import { CircleXIcon } from "lucide-react";
import React from "react";
import { Each } from "turbify-ui-elements";

interface Props {
  data: string[];
  onClick: () => void;
}

const Pills = ({ data, onClick }: Props) => {
  return (
    <div className="flex items-center flex-wrap gap-2 py-2">
      <Each
        of={data}
        render={(item, index) => {
          return (
            <div
              key={index}
              className="flex justify-between  items-center max-w-xs text-black text-sm font-medium px-3 py-1 bg-gray-300 gap-2 rounded-full"
            >
              {item}
              <button type="button" onClick={onClick}>
                <CircleXIcon className="h-4 w-4 hover:scale-105 transition-all" />
              </button>
            </div>
          );
        }}
      />
    </div>
  );
};

export default Pills;
