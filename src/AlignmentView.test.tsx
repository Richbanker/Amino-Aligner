import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { AlignmentView } from './AlignmentView';

describe('AlignmentView', () => {
  it('highlights substitutions but not case-only differences or matching gaps', () => {
    const { container } = render(<AlignmentView seq1="AC-" seq2="aD-" />);
    const cells = container.querySelectorAll<HTMLElement>('[data-align-row="2"] [data-align-char]');

    expect(cells).toHaveLength(3);
    expect(cells[0].style.background).toBe('transparent');
    expect(cells[1].style.background).toBe('rgb(255, 214, 214)');
    expect(cells[2].style.background).toBe('transparent');
  });

  it('does not render sequences of different lengths', () => {
    render(<AlignmentView seq1="AC" seq2="A" />);
    expect(screen.queryByLabelText('alignment-view')).toBeNull();
  });

  it('notifies the parent when the alignment is copied', () => {
    const onCopy = jest.fn();
    render(<AlignmentView seq1="AC" seq2="AD" onCopy={onCopy} />);

    fireEvent.copy(screen.getByLabelText('alignment-view'));

    expect(onCopy).toHaveBeenCalledTimes(1);
  });
});
