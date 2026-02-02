"use client";

import { X } from "lucide-react";
import { useState } from "react";

export function TagInput({
    label,
    placeholder = "Type and press Enter...",
    tags = [],
    onTagsChange,
    maxTags = 10
}) {
    const [inputValue, setInputValue] = useState("");

    const handleKeyDown = (e) => {
        if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            const newTag = inputValue.trim();

            if (newTag && !tags.includes(newTag) && tags.length < maxTags) {
                onTagsChange([...tags, newTag]);
                setInputValue("");
            }
        } else if (e.key === "Backspace" && !inputValue && tags.length > 0) {
            onTagsChange(tags.slice(0, -1));
        }
    };

    const removeTag = (indexToRemove) => {
        onTagsChange(tags.filter((_, index) => index !== indexToRemove));
    };

    return (
        <div className="space-y-2">
            {label && (
                <label className="text-sm font-medium leading-none">{label}</label>
            )}
            <div className="flex flex-wrap gap-2 p-2 rounded-lg border border-input bg-background focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 transition-all">
                {tags.map((tag, index) => (
                    <span
                        key={index}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary"
                    >
                        {tag}
                        <button
                            type="button"
                            onClick={() => removeTag(index)}
                            className="hover:bg-primary/20 rounded-full p-0.5 transition-colors"
                        >
                            <X className="w-3 h-3" />
                        </button>
                    </span>
                ))}
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={tags.length === 0 ? placeholder : ""}
                    className="flex-1 bg-transparent border-none outline-none text-sm min-w-[120px]"
                    disabled={tags.length >= maxTags}
                />
            </div>
            <p className="text-xs text-muted-foreground">
                {tags.length}/{maxTags} tags • Press Enter to add
            </p>
        </div>
    );
}
