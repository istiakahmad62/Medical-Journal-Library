import { Search } from "lucide-react";
import React, { useMemo, useState, type ChangeEvent } from "react";
import { getMatchedTopics } from "../../lib/getMatchedTopics";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";
import type { SearchBarProps } from "./SearchBar.type";

export const SearchBar: React.FC<SearchBarProps> = ({ onSelectTopic }) => {
  const [open, setOpen] = useState(false);
  const [inputText, setInputText] = useState("");

  const matchedTopics = useMemo(() => getMatchedTopics(inputText), [inputText]);

  const toggleCard = (flag: boolean) => {
    setOpen(flag);
  };

  const onChangeTopic = (event: ChangeEvent<HTMLInputElement>) => {
    setOpen(true);
    setInputText(event.target.value);
  };

  const clickHandler = (value: string) => {
    onSelectTopic(value);
    setOpen(false);
    setInputText("");
  };

  return (
    <div className="flex justify-end lg:px-4 relative z-0">
      <div className="absolute z-10 w-full lg:w-75">
        <InputGroup
          className={`border-[#962d91] ${open ? `rounded-b-none` : ""}`}
        >
          <InputGroupInput
            value={inputText}
            placeholder="Search Topic Name"
            onFocus={() => toggleCard(true)}
            onChange={onChangeTopic}
            onBlur={() => toggleCard(false)}
          />
          <InputGroupAddon align="inline-end">
            <Search className="text-[#962d91]" />
          </InputGroupAddon>
        </InputGroup>
        {open && (
          <Card className="rounded-t-none py-2 max-h-64 bg-[#3B5998] text-white">
            <CardContent className="px-4">
              {matchedTopics.length > 0 ? (
                matchedTopics.map((item) => (
                  <Button
                    key={item.value}
                    variant="ghost"
                    className="text-sm w-full justify-start"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => clickHandler(item.value)}
                  >
                    {item.label}
                  </Button>
                ))
              ) : (
                <span className="text-sm">No Content...</span>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};
