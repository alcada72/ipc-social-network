"use client";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Input } from "./input";
type Props = {
  dafaultValue?: string;
  hideOnSearch?: boolean;
};
export const SearchInput = ({ dafaultValue, hideOnSearch }: Props) => {
  const router = useRouter();
  const pathName = usePathname();
  const [searchInput, setSearchInput] = useState(dafaultValue ?? "");

  const handleSearchEnter = () => {
    if (searchInput) {
      router.push("/search?q=" + encodeURIComponent(searchInput));
    }
  };

  if (hideOnSearch && pathName === "/search") return null;

  return (
    <Input
      placeholder="Pesquisar Ex.: 'Bom dia'"
      icon={faMagnifyingGlass}
      filled
      value={searchInput}
      onChange={(texto) => setSearchInput(texto)}
      onEnter={handleSearchEnter}
    />
  );
};
