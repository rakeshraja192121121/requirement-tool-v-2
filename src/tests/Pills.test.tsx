import React from "react";
import {render, screen, fireEvent} from "@testing-library/react";
import "@testing-library/jest-dom";
import Pills from "../components/ui/Pills";

describe("Pills component", () => {
  const handleClick = jest.fn();
  const sampleData = ["React", "Jest", "Typescript"];

  test("renders pill items", () => {
    render(<Pills data={sampleData} onClick={handleClick} />);
    sampleData.forEach((item) => {
      expect(screen.getByText(item)).toBeInTheDocument();
    });
  });

  test("calls onClick when a close icon is clicked", () => {
    render(<Pills data={sampleData} onClick={handleClick} />);
    const buttons = screen.getAllByRole("button");
    fireEvent.click(buttons[0]);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});