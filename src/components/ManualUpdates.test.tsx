import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import ManualUpdates from './ManualUpdates';
import { manualEditions } from '../data/manualEditions';
import { decemberGuidance } from '../data/manualGuidanceDecember2025';

const openUpdate = (title: string) => fireEvent.click(screen.getByText(title).closest('button')!);

describe('ManualUpdates', () => {
  it.each([
    ['october-2026', 11],
    ['june-2026', 13],
    ['march-2026', 14],
  ] as const)('lists every change in the %s edition', (id, count) => {
    render(<ManualUpdates editionId={id} />);
    const { updates } = manualEditions.find((edition) => edition.id === id)!;
    expect(updates).toHaveLength(count);
    updates.forEach((update) => {
      expect(screen.getByText(update.title)).toBeInTheDocument();
    });
  });

  it('marks the edition on show and links to the others', () => {
    render(<ManualUpdates editionId="march-2026" />);
    const nav = within(screen.getByRole('navigation', { name: 'Manual editions' }));
    expect(nav.getByText('March 2026').closest('a')).toHaveAttribute('aria-current', 'page');
    expect(nav.getByText('June 2026').closest('a')).toHaveAttribute('href', '#june-2026-manual');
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

  it('links earlier wording to its own edition and to the current manual', () => {
    render(<ManualUpdates editionId="june-2026" />);
    openUpdate('Staff Shared Between Two Homes');

    expect(screen.getByText('Technical assistance, p. 39')).toHaveAttribute(
      'href',
      expect.stringMatching(/rev-632026\.pdf#page=40$/)
    );
    expect(screen.getByText('Same wording in the October 2026 manual, p. 40')).toHaveAttribute(
      'href',
      expect.stringMatching(/10-2026\.pdf#page=41$/)
    );
  });

  it('gives every passage from an earlier edition its page in the current manual', () => {
    manualEditions.slice(1).forEach(({ updates }) =>
      updates.forEach((update) =>
        update.after.forEach((quote) => {
          expect(quote.currentPage).toBeGreaterThanOrEqual(quote.page);
        })
      )
    );
  });

  it('links every change to each rule it cites', () => {
    manualEditions.forEach(({ id, updates }) => {
      const { unmount } = render(<ManualUpdates editionId={id} />);
      updates.forEach((update) => {
        openUpdate(update.title);
        const links = screen.getAllByText(/PDF page/);
        expect(links).toHaveLength(update.rule.split(', ').length);
        links.forEach((link) =>
          expect(link.closest('a')).toHaveAttribute('href', expect.stringMatching(/AFC-Ruleset-Final\.pdf#page=\d+$/))
        );
      });
      unmount();
    });
  });

  it('shows the rules December gave guidance on, and which later editions changed them', () => {
    render(<ManualUpdates editionId="december-2025" />);
    expect(screen.getByText(/no earlier one to compare/)).toBeInTheDocument();
    expect(decemberGuidance).toHaveLength(56);

    const staffing = screen.getByText(/^R 400\.633, /);
    expect(staffing).toHaveAttribute('href', expect.stringMatching(/Licensing-Technical-Assistance-Manual\.pdf#page=35$/));
    const row = within(staffing.closest('li')!);
    expect(row.getAllByText(/^Changed /).map((link) => link.textContent)).toEqual([
      'Changed March 2026',
      'Changed June 2026',
    ]);
  });

  it('explains where "Must" comes from on every edition with key points', () => {
    manualEditions.forEach(({ id, updates }) => {
      const { unmount } = render(<ManualUpdates editionId={id} />);
      expect(screen.queryAllByText(/can come from the rule itself/)).toHaveLength(updates.length > 0 ? 1 : 0);
      unmount();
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
