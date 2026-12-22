import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ManualUpdates from './ManualUpdates';
import { manualUpdates } from '../data/manualUpdates';

const openUpdate = (title: string) => fireEvent.click(screen.getByText(title).closest('button')!);

describe('ManualUpdates', () => {
  it('lists every October 2026 change', () => {
    render(<ManualUpdates />);
    expect(manualUpdates).toHaveLength(11);
    manualUpdates.forEach((update) => {
      expect(screen.getByText(update.title)).toBeInTheDocument();
    });
  });

  it('shows the June and October wording, each linked to its own edition', () => {
    render(<ManualUpdates />);
    openUpdate('Heating Blankets and Heated Mattresses');

    expect(screen.getByText(/heated mattresses is prohibited/)).toBeInTheDocument();
    expect(screen.getByText(/is permitted/)).toBeInTheDocument();
    expect(screen.getByText('Technical assistance, p. 127')).toHaveAttribute(
      'href',
      expect.stringMatching(/rev-632026\.pdf#page=128$/)
    );
    expect(screen.getByText('Technical assistance, p. 130')).toHaveAttribute(
      'href',
      expect.stringMatching(/10-2026\.pdf#page=131$/)
    );
  });

  it('opens one change at a time and closes it on a second click', () => {
    render(<ManualUpdates />);
    openUpdate('How LARA Judges Capability');
    openUpdate('Storing Insulin Pens Outside the Box');
    expect(screen.getAllByText('Key points')).toHaveLength(1);

    openUpdate('Storing Insulin Pens Outside the Box');
    expect(screen.queryByText('Key points')).not.toBeInTheDocument();
  });

  it('links every change to its rule in the ruleset', () => {
    render(<ManualUpdates />);
    manualUpdates.forEach((update) => {
      openUpdate(update.title);
      expect(screen.getByText(new RegExp('PDF page')).closest('a')).toHaveAttribute(
        'href',
        expect.stringMatching(/AFC-Ruleset-Final\.pdf#page=\d+$/)
      );
    });
  });

  it('ends with an invitation to reply by email', () => {
    render(<ManualUpdates />);
    expect(screen.getByText('hello@jirehdigitalsolutions.com')).toHaveAttribute(
      'href',
      'mailto:hello@jirehdigitalsolutions.com'
    );
  });
});
