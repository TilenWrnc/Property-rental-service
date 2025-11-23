"use client"

import { useEffect, useState } from "react";
import * as React from "react";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export type Country = {
  code: string;
  name: string;
  flag: string;
};

type CountryPickerProps = {
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
};

const CountryPicker = ({ value, setValue }: CountryPickerProps) => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [open, setOpen] = React.useState(false);

  const [search, setSearch] = useState("");

  useEffect(() => {
  const fetchCountries = async () => {
    try {
        const res = await fetch(
            "https://restcountries.com/v3.1/all?fields=name,cca2,flag"
        );

        if (!res.ok) throw new Error(`Error fetching countries: ${res.status}`);
        const data = await res.json();

        if (!Array.isArray(data)) {
            console.error("Unexpected response shape:", data);
            return;
        }

        const formatted: Country[] = data.map((c: any) => ({
            code: c.cca2,
            name: c.name.common,
            flag: c.flag,
        }));

        formatted.sort((a, b) => a.name.localeCompare(b.name));
        setCountries(formatted);
        } catch (err) {
        console.error("Failed to fetch countries:", err);
        }
    };

    fetchCountries();
    }, []);


  const filteredCountries = countries.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-[250px] justify-between"
          >
            {value
              ? countries.find((country) => country.name === value)?.flag + " " + value
              : "Select country"}
            <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-[250px] p-0">
          <Command>
            <CommandInput
              placeholder="Search country..."
              value={search}
              onValueChange={setSearch}
            />
            <CommandList>
              <CommandEmpty>No country found.</CommandEmpty>
              <CommandGroup>
                  {filteredCountries.map((country) => (
                      <CommandItem
                      key={country.code}
                      value={country.name}
                      onSelect={(currentValue) => {
                          setValue(currentValue === value ? "" : currentValue);
                          setOpen(false);
                          setSearch("");
                      }}
                      >
                      <CheckIcon
                          className={cn(
                          "mr-2 h-4 w-4",
                          value === country.name ? "opacity-100" : "opacity-0"
                          )}
                      />
                      {/* Add country code before flag and name */}
                      <span className="mr-2 font-mono text-sm">{country.code}</span>
                      <span className="mr-2">{country.flag}</span>
                      {country.name}
                      </CommandItem>
                  ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default CountryPicker;
