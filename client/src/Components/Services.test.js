import { render, screen } from "@testing-library/react";
import Services from "./Services";

describe("test contact", () => {
    it("renders the service icon", () => {
        render(<Services />);
        const TestIcon1 = screen.getByTestId("icon1");
        expect(TestIcon1).toBeInTheDocument();
    });
    it("renders the service icon", () => {
        render(<Services />);
        const TestIcon2 = screen.getByTestId("icon2");
        expect(TestIcon2).toBeInTheDocument();
    });
    it("renders the service icon", () => {
        render(<Services />);
        const TestIcon3 = screen.getByTestId("icon3");
        expect(TestIcon3).toBeInTheDocument();
    });
    it("renders the service icon", () => {
        render(<Services />);
        const TestIcon4 = screen.getByTestId("icon3");
        expect(TestIcon4).toBeInTheDocument();
    });
    it("test heading h2", () => {
      render(<Services />);
      const element = screen.getByText(/Our Services/i);
      expect(element).toBeInTheDocument();
    });
    
      

})


