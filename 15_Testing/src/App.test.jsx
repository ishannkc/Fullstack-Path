import App from "./App";
import { userEvent } from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";
import { test, expect, describe } from "vitest";

describe("Passes user interactions", () => {
  test("updates the top text", async () => {
    //Arrange
    const user = userEvent.setup(); //create session for the user
    render(<App />);
    const topTextBox = screen.getAllByRole("textbox")[0];

    //Act
    await user.clear(topTextBox);
    await user.type(topTextBox, "A coder does not simply");

    //Assert
    expect(screen.getByText("A coder does not simply")).toBeInTheDocument();
  });

  test("updates the bottom text", async () => {
    const user = userEvent.setup();
    render(<App />);
    const bottomTextBox = screen.getAllByRole("textbox")[1];

    await user.clear(bottomTextBox);
    await user.type(bottomTextBox, "Code without coffee");

    expect(screen.getByText("Code without coffee")).toBeInTheDocument();
  });

  test('gets the new meme image', async()=>{
    const user = userEvent.setup()
    render(<App/>)
    const getMemeButton = screen.getByRole('button')

    await user.click(getMemeButton)

    expect(screen.getAllByRole('img')[1].src).toBe('https://i.imgflip.com/1c1uej.jpg')
  })
});
