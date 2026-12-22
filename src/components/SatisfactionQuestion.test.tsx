import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AFCRulesInfographic from './AFCRulesInfographic';
import SatisfactionQuestion from './SatisfactionQuestion';
import { trackSatisfactionAnswer, trackSatisfactionComment } from '../analytics';

jest.mock('../analytics');

const QUESTION = 'Did you find what you needed?';

describe('SatisfactionQuestion', () => {
  beforeEach(() => jest.clearAllMocks());

  it('records one answer, then offers an optional comment', () => {
    render(<SatisfactionQuestion view="rules" facility="small" />);
    fireEvent.click(screen.getByRole('button', { name: 'Partly' }));

    expect(trackSatisfactionAnswer).toHaveBeenCalledTimes(1);
    expect(trackSatisfactionAnswer).toHaveBeenCalledWith('partly', 'rules', 'small');
    expect(screen.queryByRole('button', { name: 'Yes' })).not.toBeInTheDocument();
    expect(screen.getByText("Please don't include resident names or details.")).toBeInTheDocument();
  });

  it('sends a trimmed comment once and thanks the visitor', () => {
    render(<SatisfactionQuestion view="manual" facility="family" />);
    fireEvent.click(screen.getByRole('button', { name: 'No' }));
    fireEvent.change(screen.getByLabelText(/What were you looking for/), { target: { value: '  staffing ratio ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send comment' }));

    expect(trackSatisfactionComment).toHaveBeenCalledTimes(1);
    expect(trackSatisfactionComment).toHaveBeenCalledWith('staffing ratio', 'no', 'manual', 'family');
    expect(screen.getByRole('status')).toHaveTextContent('Your comment was sent');
    expect(screen.queryByRole('button', { name: 'Send comment' })).not.toBeInTheDocument();
  });

  it('does not send a blank comment', () => {
    render(<SatisfactionQuestion view="rules" facility="small" />);
    fireEvent.click(screen.getByRole('button', { name: 'Yes' }));
    fireEvent.change(screen.getByLabelText(/What were you looking for/), { target: { value: '   ' } });
    expect(screen.getByRole('button', { name: 'Send comment' })).toBeDisabled();
  });
});

describe('when the question appears', () => {
  afterEach(() => {
    window.location.hash = '';
  });

  it('waits until a rule card is opened, and stays after it is closed', () => {
    render(<AFCRulesInfographic />);
    expect(screen.queryByText(QUESTION)).not.toBeInTheDocument();

    const card = screen.getByText('AFC New Provider Training Required').closest('button')!;
    fireEvent.click(card);
    expect(screen.getByText(QUESTION)).toBeInTheDocument();
    fireEvent.click(card);
    expect(screen.getByText(QUESTION)).toBeInTheDocument();
  });
});
