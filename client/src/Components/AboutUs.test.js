import { render, screen } from '@testing-library/react';
import AboutUs from './AboutUs';

describe("To test element", () => {
    it('renders Heading', () => {
        render(<AboutUs />);
        const sectionTitle = screen.getByRole('title');
        expect(sectionTitle).toBeInTheDocument();
    });
    it('renders text', () => {
        render(<AboutUs />);
        const text = screen.getByRole('text');
        expect(text).toBeInTheDocument();
    });
    it("test image", () => {
        render(<AboutUs />)
        const element = screen.getByAltText("Home Nest Building")
        expect(element).toBeInTheDocument()
    });
    
      
})