import { useEffect, useState } from "react";
import { Checkbox } from "turbify-ui-elements";

interface CheckboxOption {
  label: string;
  value: string;
}

interface CheckboxGroupProps {
  options: CheckboxOption[];
  labelPosition?: "left" | "right";
  size?: "xsm" | "sm" | "md" | "lg" | "xl" | "2xl";
  onChange?: (selected: string[]) => void;
}

export default function CheckboxGroup({
  options,
  labelPosition = "right",
  size = "md",
  onChange,
}: CheckboxGroupProps) {
  const [selectedValues, setSelectedValues] = useState<string[]>([]);

  const allSelected = selectedValues.length === options.length;
  const noneSelected = selectedValues.length === 0;
  const isIndeterminate = !allSelected && !noneSelected;

  const selectAllCheckedState = isIndeterminate
    ? 'indeterminate'
    : allSelected;

  const toggleSelectAll = () => {
    const newSelected = allSelected || isIndeterminate
      ? []
      : options.map((o) => o.value);
    setSelectedValues(newSelected);
  };

  const toggleSingle = (value: string) => {
    const newSelected = selectedValues.includes(value)
      ? selectedValues.filter((v) => v !== value) 
      : [...selectedValues, value];
    setSelectedValues(newSelected);
  };

  useEffect(() => {
    onChange?.(selectedValues);
  }, [selectedValues, onChange]);

  return (
    <div className="space-y-4">
      <Checkbox
        label="Select All"
        size={size}
        checked={selectAllCheckedState}
        onCheckedChange={toggleSelectAll}
        labelPosition={labelPosition}
      />

      <div className="flex flex-col gap-4">
        {options.map((option) => (
          <Checkbox
            key={option.value}
            id={`checkbox-${option.value}`}
            label={option.label}
            size={size}
            checked={selectedValues.includes(option.value)}
            onCheckedChange={() => toggleSingle(option.value)}
            labelPosition={labelPosition}
          />
        ))}
      </div>
    </div>
  );
}
