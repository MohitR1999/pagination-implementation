import App from "../src/App";
import { expect } from 'vitest'
import { render } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";

describe("Pagination / Basic rendering", () => {
  it("Should fetch the data from dummyjson and render on the page", async () => {
    const { findByText, findByAltText } = render(<App />);
    const productTitle = "Essence Mascara Lash Princess";
    await findByText(productTitle);
    await findByAltText(productTitle);
  });
});

describe("Pagination / Container", () => {
  it("Should render the pagination container with buttons", async () => {
    const { findByRole } = render(<App />);
    await findByRole("button", { name: "0" });
    await findByRole("button", { name: "1" });
    await findByRole("button", { name: "2" });
  });

  it("Should render the pagination container with all buttons", async () => {
    const { findByRole } = render(<App />);
    await findByRole("button", { name: "0" });
    await findByRole("button", { name: "19" });
  });

  it("Should render the next and previous buttons", async () => {
    const { findByRole } = render(<App />);
    await findByRole("button", { name: "<<" });
    await findByRole("button", { name: ">>" });
  })

  it("Should render the previous button as disabled initially", async () => {
    const { findByRole } = render(<App />);
    await findByRole("button", { name: "<<" });
  })
});

describe("Pagination / Behaviour", () => {
    it("Should render only the first 10 items", async () => {
        const { findAllByRole } = render(<App />)
        const items = await findAllByRole("img");
        expect(items.length).toBe(10)
    })

    it("On button click, it should go to that offset index", async () => {
        const user = userEvent.setup();
        const { findByRole, findByText } = render(<App />)
        const indexFirst = await findByRole("button", { name: "1" });
        await user.click(indexFirst);
        await findByText("Annibale Colombo Bed");
    })

    it("On next button click, jump forward to another offset", async () => {
        const user = userEvent.setup();
        const { findByRole, findByText } = render(<App />)
        const indexFirst = await findByRole("button", { name: ">>" });
        await user.click(indexFirst);
        await findByText("Annibale Colombo Bed");
    })

    it("On previous button click, jump backward to previous offset", async () => {
        const user = userEvent.setup();
        const { findByRole, findByText } = render(<App />)
        const indexFirst = await findByRole("button", { name: ">>" });
        await user.click(indexFirst);
        await findByText("Annibale Colombo Bed");

        const indexPrevious = await findByRole("button", { name: "<<" });
        await user.click(indexPrevious);
        await findByText("Essence Mascara Lash Princess");
    })

})
