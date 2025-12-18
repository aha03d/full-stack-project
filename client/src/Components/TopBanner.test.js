import TopBanner from "./TopBanner";
import { screen, render } from '@testing-library/react'
describe("test Home page", () => {
    it("test image", () => {
        render(<TopBanner />)
        const element = screen.getByAltText("sofa")
        expect(element).toBeInTheDocument()
    })
    it("test heading", () => {
      render(<TopBanner />);
      const element = screen.getByText(/Style Your Space/i);
      expect(element).toBeInTheDocument();
    });
    
})