import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Card } from '../Card';

describe('Card component', () => {
  it('should render children correctly', () => {
    render(<Card>Card content</Card>);
    expect(screen.getByText('Card content')).toBeInTheDocument();
  });

  it('should render title when provided', () => {
    render(<Card title="Card Title">Content</Card>);
    expect(screen.getByText('Card Title')).toBeInTheDocument();
  });

  it('should not render title section when not provided', () => {
    render(<Card>Content only</Card>);
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
  });

  it('should apply default styles', () => {
    const { container } = render(<Card>Content</Card>);
    const card = container.firstChild as HTMLElement;

    expect(card.className).toContain('bg-white');
    expect(card.className).toContain('border');
    expect(card.className).toContain('rounded-lg');
    expect(card.className).toContain('shadow-sm');
  });

  it('should merge custom className', () => {
    const { container } = render(<Card className="custom-class">Content</Card>);
    const card = container.firstChild as HTMLElement;

    expect(card.className).toContain('custom-class');
    expect(card.className).toContain('bg-white'); // Still has default styles
  });

  it('should render complex children', () => {
    render(
      <Card>
        <div data-testid="child-1">First</div>
        <div data-testid="child-2">Second</div>
      </Card>
    );

    expect(screen.getByTestId('child-1')).toBeInTheDocument();
    expect(screen.getByTestId('child-2')).toBeInTheDocument();
  });

  it('should have proper heading styles when title is provided', () => {
    render(<Card title="Styled Title">Content</Card>);
    const heading = screen.getByText('Styled Title');

    expect(heading.tagName).toBe('H3');
    expect(heading.className).toContain('text-lg');
    expect(heading.className).toContain('font-semibold');
  });
});
