import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

// Mock framer-motion to render a plain div so we can test props
vi.mock('framer-motion', () => ({
  useReducedMotion: vi.fn(() => false),
  motion: {
    div: ({
      children,
      className,
      initial,
      whileInView,
      transition,
      viewport,
      ...rest
    }: React.HTMLAttributes<HTMLDivElement> & {
      initial?: Record<string, unknown>;
      whileInView?: Record<string, unknown>;
      transition?: Record<string, unknown>;
      viewport?: Record<string, unknown>;
    }) => (
      <div
        data-testid="motion-div"
        className={className}
        data-initial={JSON.stringify(initial)}
        data-while-in-view={JSON.stringify(whileInView)}
        data-viewport={JSON.stringify(viewport)}
        data-transition={JSON.stringify(transition)}
        {...rest}
      >
        {children}
      </div>
    ),
  },
}));

import { ScrollAnimate } from '../scroll-animate';
import { useReducedMotion } from 'framer-motion';

describe('ScrollAnimate', () => {
  it('renders children correctly', () => {
    render(
      <ScrollAnimate>
        <p>Hello World</p>
      </ScrollAnimate>,
    );

    expect(screen.getByText('Hello World')).toBeInTheDocument();
  });

  it('applies a custom className', () => {
    render(
      <ScrollAnimate className="my-custom-class">
        <span>Content</span>
      </ScrollAnimate>,
    );

    const wrapper = screen.getByTestId('motion-div');
    expect(wrapper).toHaveClass('my-custom-class');
  });

  it('uses default delay of 0 when no delay prop is provided', () => {
    render(
      <ScrollAnimate>
        <span>No delay</span>
      </ScrollAnimate>,
    );

    const wrapper = screen.getByTestId('motion-div');
    const transition = JSON.parse(
      wrapper.getAttribute('data-transition') ?? '{}',
    );
    expect(transition.delay).toBe(0);
  });

  it('accepts and forwards a custom delay prop', () => {
    render(
      <ScrollAnimate delay={0.5}>
        <span>Delayed</span>
      </ScrollAnimate>,
    );

    const wrapper = screen.getByTestId('motion-div');
    const transition = JSON.parse(
      wrapper.getAttribute('data-transition') ?? '{}',
    );
    expect(transition.delay).toBe(0.5);
  });

  it('fades and slides content into place as it enters the viewport', () => {
    render(
      <ScrollAnimate>
        <span>Animate me</span>
      </ScrollAnimate>,
    );

    const wrapper = screen.getByTestId('motion-div');
    const initial = JSON.parse(
      wrapper.getAttribute('data-initial') ?? '{}',
    );
    expect(initial).toEqual({ opacity: 0, y: 24 });
    expect(JSON.parse(wrapper.getAttribute('data-while-in-view') ?? '{}')).toEqual({
      opacity: 1,
      y: 0,
    });
    expect(JSON.parse(wrapper.getAttribute('data-viewport') ?? '{}')).toMatchObject({
      once: true,
    });
  });

  it('shows content immediately when reduced motion is preferred', () => {
    vi.mocked(useReducedMotion).mockReturnValueOnce(true);
    render(<ScrollAnimate>Visible content</ScrollAnimate>);

    expect(screen.getByText('Visible content')).toBeVisible();
    expect(screen.queryByTestId('motion-div')).not.toBeInTheDocument();
  });
});
