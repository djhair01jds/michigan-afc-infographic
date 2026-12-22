import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import FeedbackConfirmation from './FeedbackConfirmation';
import { handleFeedbackSent } from '../feedback';
import { trackFeedback } from '../analytics';

jest.mock('../analytics');

const HEADING = 'We received your feedback';
const fetchMock = jest.fn();
let reportCount = 0;

const send = (data: { message: string; name?: string; email?: string }, reportId = `abcdef12-${++reportCount}`) =>
  act(async () => handleFeedbackSent(data, reportId));

describe('FeedbackConfirmation', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    fetchMock.mockResolvedValue({ ok: true });
    global.fetch = fetchMock;
  });

  it('shows nothing until feedback is sent, then stays until it is closed', async () => {
    render(<FeedbackConfirmation />);
    expect(screen.queryByText(HEADING)).not.toBeInTheDocument();

    await send({ message: 'Add a print view', email: 'pat@example.com' });
    expect(screen.getByText(HEADING)).toBeInTheDocument();
    expect(screen.getByText('pat@example.com')).toBeInTheDocument();
    expect(screen.getByText('Reference: abcdef12')).toBeInTheDocument();
    expect(screen.getByRole('region', { name: HEADING })).toHaveFocus();

    fireEvent.click(screen.getByRole('button', { name: 'Close confirmation' }));
    expect(screen.queryByText(HEADING)).not.toBeInTheDocument();
  });

  it('asks for a receipt with only the email, never the name or message', async () => {
    render(<FeedbackConfirmation />);
    await send({ message: 'Private words', name: 'Pat', email: ' pat@example.com ' });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const body = fetchMock.mock.calls[0][1].body;
    expect(JSON.parse(body).fields.map((field: { value: string }) => field.value)).toEqual(['pat@example.com']);
    expect(body).not.toMatch(/Private words|Pat/);
  });

  it('promises no reply and asks for no receipt when no email was left', async () => {
    render(<FeedbackConfirmation />);
    await send({ message: 'Add a print view', email: '' });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.getByText(/we can't send you a reply/)).toBeInTheDocument();
  });

  it('handles a report once, even when the widget reports it twice', async () => {
    render(<FeedbackConfirmation />);
    await send({ message: 'Add a print view', email: 'pat@example.com' }, 'same-report');
    await send({ message: 'Add a print view', email: 'pat@example.com' }, 'same-report');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(trackFeedback).toHaveBeenCalledTimes(1);
  });

  it('still confirms the report when the receipt request fails', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    fetchMock.mockRejectedValue(new Error('blocked'));
    render(<FeedbackConfirmation />);
    await send({ message: 'Add a print view', email: 'pat@example.com' });
    expect(screen.getByText(HEADING)).toBeInTheDocument();
    warn.mockRestore();
  });
});
