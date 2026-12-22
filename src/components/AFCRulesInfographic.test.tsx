import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import AFCRulesInfographic from './AFCRulesInfographic';
import { LAST_CHECKED } from '../data/manual';

describe('AFCRulesInfographic', () => {
  describe('Rendering', () => {
    it('renders without crashing', () => {
      render(<AFCRulesInfographic />);
    });

    it('shows when the content was last checked', () => {
      render(<AFCRulesInfographic />);
      expect(screen.getByText(`Last checked against LARA's rules and manual: ${LAST_CHECKED}`)).toBeInTheDocument();
    });

    it('renders the main title', () => {
      render(<AFCRulesInfographic />);
      expect(screen.getByText('Michigan AFC Rules Comparison')).toBeInTheDocument();
    });

    it('renders the subtitle', () => {
      render(<AFCRulesInfographic />);
      expect(screen.getByText('November 2025 Unified Ruleset & Technical Assistance Manuals (December 2025 to October 2026) - Interactive Analysis')).toBeInTheDocument();
    });

    it('renders all four facility type buttons', () => {
      render(<AFCRulesInfographic />);
      expect(screen.getByText('Family Home')).toBeInTheDocument();
      expect(screen.getByText('Small Group Home')).toBeInTheDocument();
      expect(screen.getByText('Large Group Home')).toBeInTheDocument();
      expect(screen.getByText('Congregate Facility')).toBeInTheDocument();
    });

    it('renders capacity labels for each facility type', () => {
      render(<AFCRulesInfographic />);
      expect(screen.getByText('Up to 6 residents')).toBeInTheDocument();
      expect(screen.getByText('Up to 12 residents')).toBeInTheDocument();
      expect(screen.getByText('13-20 residents')).toBeInTheDocument();
      expect(screen.getByText('21+ residents')).toBeInTheDocument();
    });

    it('renders the impact summary section', () => {
      render(<AFCRulesInfographic />);
      expect(screen.getByText('High Impact')).toBeInTheDocument();
      expect(screen.getByText('Medium Impact')).toBeInTheDocument();
      expect(screen.getByText('Beneficial')).toBeInTheDocument();
      expect(screen.getByText('No Change')).toBeInTheDocument();
    });

    it('renders the important notes section', () => {
      render(<AFCRulesInfographic />);
      expect(screen.getByText('Important Notes:')).toBeInTheDocument();
    });
  });

  describe('Default State', () => {
    it('defaults to Small Group Home selected', () => {
      render(<AFCRulesInfographic />);
      expect(screen.getByText('Small Group Home - Change Summary')).toBeInTheDocument();
    });

    it('shows change cards for Small Group Home by default', () => {
      render(<AFCRulesInfographic />);
      // Small Group Home has "AFC New Provider Training Required" as first item
      expect(screen.getByText('AFC New Provider Training Required')).toBeInTheDocument();
    });
  });

  describe('Facility Type Selection', () => {
    it('switches to Family Home when clicked', () => {
      render(<AFCRulesInfographic />);
      fireEvent.click(screen.getByText('Family Home'));
      expect(screen.getByText('Family Home - Change Summary')).toBeInTheDocument();
    });

    it('switches to Large Group Home when clicked', () => {
      render(<AFCRulesInfographic />);
      fireEvent.click(screen.getByText('Large Group Home'));
      expect(screen.getByText('Large Group Home - Change Summary')).toBeInTheDocument();
    });

    it('switches to Congregate Facility when clicked', () => {
      render(<AFCRulesInfographic />);
      fireEvent.click(screen.getByText('Congregate Facility'));
      expect(screen.getByText('Congregate Facility - Change Summary')).toBeInTheDocument();
    });

    it('collapses expanded cards when switching facility type', () => {
      render(<AFCRulesInfographic />);

      // Expand a card in Small Group Home
      const trainingCard = screen.getByText('AFC New Provider Training Required').closest('button');
      fireEvent.click(trainingCard!);
      expect(screen.getByText('ACTION REQUIRED')).toBeInTheDocument();

      // Switch to Family Home
      fireEvent.click(screen.getByText('Family Home'));

      // The expanded content should no longer be visible (card collapsed)
      expect(screen.queryByText('ACTION REQUIRED')).not.toBeInTheDocument();
    });
  });

  describe('Card Expansion', () => {
    it('expands a card when clicked', () => {
      render(<AFCRulesInfographic />);

      const trainingCard = screen.getByText('AFC New Provider Training Required').closest('button');
      fireEvent.click(trainingCard!);

      expect(screen.getByText('ACTION REQUIRED')).toBeInTheDocument();
      expect(screen.getByText(/keep proof of completion/)).toBeInTheDocument();
    });

    it('collapses an expanded card when clicked again', () => {
      render(<AFCRulesInfographic />);

      const trainingCard = screen.getByText('AFC New Provider Training Required').closest('button');

      // Expand
      fireEvent.click(trainingCard!);
      expect(screen.getByText('ACTION REQUIRED')).toBeInTheDocument();

      // Collapse
      fireEvent.click(trainingCard!);
      expect(screen.queryByText('ACTION REQUIRED')).not.toBeInTheDocument();
    });

    it('only allows one card expanded at a time', () => {
      render(<AFCRulesInfographic />);

      // Find two different cards
      const cards = screen.getAllByText(/Training|Fire Safety/).filter(el =>
        el.closest('button')
      );

      const firstCard = cards[0].closest('button');
      const secondCard = cards[1].closest('button');

      // Expand first card
      fireEvent.click(firstCard!);
      const actionRequiredElements = screen.getAllByText('ACTION REQUIRED');
      expect(actionRequiredElements).toHaveLength(1);

      // Expand second card - first should collapse
      fireEvent.click(secondCard!);
      const actionRequiredAfter = screen.getAllByText('ACTION REQUIRED');
      expect(actionRequiredAfter).toHaveLength(1);
    });

    it('shows old vs new rule comparison when expanded', () => {
      render(<AFCRulesInfographic />);

      const trainingCard = screen.getByText('AFC New Provider Training Required').closest('button');
      fireEvent.click(trainingCard!);

      expect(screen.getByText(/OLD RULE:/)).toBeInTheDocument();
      expect(screen.getByText(/NEW RULE:/)).toBeInTheDocument();
    });

    it('shows timeline and cost information', () => {
      render(<AFCRulesInfographic />);

      // Timeline and cost are visible in the collapsed card header
      expect(screen.getByText('6 months from license/hire')).toBeInTheDocument();
      expect(screen.getByText('$0 (free training)')).toBeInTheDocument();
    });
  });

  describe('Impact Counts', () => {
    it.each([
      ['Family Home', 4, 8, 4, 1],
      ['Small Group Home', 3, 4, 6, 2],
      ['Large Group Home', 3, 5, 4, 1],
      ['Congregate Facility', 3, 6, 4, 1],
    ])('displays correct impact counts for %s', (facility, high, medium, beneficial, none) => {
      render(<AFCRulesInfographic />);
      fireEvent.click(screen.getByText(facility));

      const countFor = (label: string) => screen.getByText(label).previousElementSibling;
      expect(countFor('High Impact')).toHaveTextContent(String(high));
      expect(countFor('Medium Impact')).toHaveTextContent(String(medium));
      expect(countFor('Beneficial')).toHaveTextContent(String(beneficial));
      expect(countFor('No Change')).toHaveTextContent(String(none));
    });
  });

  describe('Link Attributes', () => {
    it('external links have target="_blank"', () => {
      render(<AFCRulesInfographic />);

      // Expand a card to see the PDF links
      const trainingCard = screen.getByText('AFC New Provider Training Required').closest('button');
      fireEvent.click(trainingCard!);

      const pdfLinks = screen.getAllByText(/PDF page/);
      pdfLinks.forEach(link => {
        expect(link.closest('a')).toHaveAttribute('target', '_blank');
      });
    });

    it('external links have rel="noopener noreferrer"', () => {
      render(<AFCRulesInfographic />);

      // Expand a card to see the PDF links
      const trainingCard = screen.getByText('AFC New Provider Training Required').closest('button');
      fireEvent.click(trainingCard!);

      const pdfLinks = screen.getAllByText(/PDF page/);
      pdfLinks.forEach(link => {
        expect(link.closest('a')).toHaveAttribute('rel', 'noopener noreferrer');
      });
    });

    it('sponsor link has correct attributes', () => {
      render(<AFCRulesInfographic />);

      const sponsorLink = screen.getByText('Jireh Digital Solutions');
      expect(sponsorLink).toHaveAttribute('target', '_blank');
      expect(sponsorLink).toHaveAttribute('rel', 'noopener noreferrer');
      expect(sponsorLink).toHaveAttribute('href', 'https://jirehdigitalsolutions.com/');
    });
  });

  describe('Navigation', () => {
    afterEach(() => {
      window.location.hash = '';
    });

    const siteNav = () => screen.getByRole('navigation', { name: 'Site sections' });

    it('opens on the rules, with the manual updates one click away', async () => {
      render(<AFCRulesInfographic />);
      expect(screen.queryByText('October 2026 Manual Updates')).not.toBeInTheDocument();

      fireEvent.click(within(siteNav()).getByText('Manual Updates'));

      expect(await screen.findByText('October 2026 Manual Updates')).toBeInTheDocument();
      expect(screen.queryByText('Family Home')).not.toBeInTheDocument();
      expect(within(siteNav()).getByText('Manual Updates').closest('a')).toHaveAttribute('aria-current', 'page');
    });

    it('opens an earlier edition directly from a shared link', () => {
      window.location.hash = '#march-2026-manual';
      render(<AFCRulesInfographic />);
      expect(screen.getByText('March 2026 Manual Updates')).toBeInTheDocument();
      expect(within(siteNav()).getByText('Manual Updates').closest('a')).toHaveAttribute('aria-current', 'page');
    });

    it('opens the manual updates directly from a shared link', () => {
      window.location.hash = '#october-2026-manual';
      render(<AFCRulesInfographic />);
      expect(screen.getByText('October 2026 Manual Updates')).toBeInTheDocument();
    });

    it('keeps on-site navigation in the same tab and source documents in new ones', () => {
      render(<AFCRulesInfographic />);
      within(siteNav())
        .getAllByRole('link')
        .forEach((link) => {
          expect(link).toHaveAttribute('href', expect.stringMatching(/^#/));
          expect(link).not.toHaveAttribute('target');
        });

      const documents = within(screen.getByText('Official LARA documents (PDF):').parentElement!).getAllByRole('link');
      expect(documents).toHaveLength(3);
      documents.forEach((link) => {
        expect(link).toHaveAttribute('href', expect.stringMatching(/^https:\/\/www\.michigan\.gov\/.*\.pdf$/));
        expect(link).toHaveAttribute('target', '_blank');
      });
    });
  });

  describe('Technical Assistance Manual', () => {
    it("shows the manual's guidance, linked to its page, on an expanded card", () => {
      render(<AFCRulesInfographic />);
      fireEvent.click(screen.getByText('AFC New Provider Training Required').closest('button')!);

      expect(screen.getByText("What the state's manual adds")).toBeInTheDocument();
      // Printed page 28 is page 29 of the PDF
      expect(screen.getByText('Manual p. 28')).toHaveAttribute('href', expect.stringMatching(/10-2026\.pdf#page=29$/));
    });

    it('omits the guidance block when the manual adds nothing to a rule', () => {
      render(<AFCRulesInfographic />);
      fireEvent.click(screen.getByText('Family Home'));
      fireEvent.click(screen.getByText(/Wheelchair/).closest('button')!);

      expect(screen.getByText('ACTION REQUIRED')).toBeInTheDocument();
      expect(screen.queryByText("What the state's manual adds")).not.toBeInTheDocument();
    });
  });

  describe('Rule links', () => {
    it.each(['Family Home', 'Small Group Home', 'Large Group Home', 'Congregate Facility'])(
      'opens the ruleset at the right page for every rule cited on %s cards',
      (facility) => {
        render(<AFCRulesInfographic />);
        fireEvent.click(screen.getByText(facility));

        const cards = screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.closest('button')!);
        cards.filter(Boolean).forEach((card) => {
          fireEvent.click(card);
          const panel = screen.getByText(/NEW RULE:/);
          const cited = panel.textContent!.match(/R 400\.\d+/g)!;
          const links = within(panel.parentElement!).getAllByRole('link');

          expect(links).toHaveLength(cited.length);
          links.forEach((link) => {
            const page = link.textContent!.match(/PDF page (\d+)/)![1];
            expect(link.getAttribute('href')).toMatch(new RegExp(`AFC-Ruleset-Final\\.pdf#page=${page}$`));
          });
        });
      }
    );

    it('opens the previous rules at the cited page too', () => {
      render(<AFCRulesInfographic />);
      fireEvent.click(screen.getByText('Enhanced Staff Training Requirements').closest('button')!);
      expect(screen.getByText('R 400.14204, PDF page 11')).toHaveAttribute(
        'href',
        '/small_group_home_rules.pdf#page=11'
      );
    });

    it('opens the whole document when a card cites no single previous rule', () => {
      render(<AFCRulesInfographic />);
      fireEvent.click(screen.getByText('Family Home'));
      fireEvent.click(screen.getByText('AFC New Provider Training Required').closest('button')!);
      expect(screen.getByText('Previous rules (whole PDF)')).toHaveAttribute('href', '/family_home_rules.pdf');
    });
  });

  describe('Impact Badges', () => {
    it('displays HIGH badge for high impact items', () => {
      render(<AFCRulesInfographic />);
      expect(screen.getAllByText(/HIGH/).length).toBeGreaterThan(0);
    });

    it('displays MEDIUM badge for medium impact items', () => {
      render(<AFCRulesInfographic />);
      expect(screen.getAllByText(/MEDIUM/).length).toBeGreaterThan(0);
    });

    it('displays BENEFICIAL badge for beneficial items', () => {
      render(<AFCRulesInfographic />);
      expect(screen.getAllByText(/BENEFICIAL/).length).toBeGreaterThan(0);
    });
  });

  describe('Visual Comparison', () => {
    it('shows before/after visual when card is expanded', () => {
      render(<AFCRulesInfographic />);

      const trainingCard = screen.getByText('AFC New Provider Training Required').closest('button');
      fireEvent.click(trainingCard!);

      expect(screen.getByText('Quick Visual')).toBeInTheDocument();
      expect(screen.getByText('Before')).toBeInTheDocument();
      expect(screen.getByText('After')).toBeInTheDocument();
    });
  });
});
