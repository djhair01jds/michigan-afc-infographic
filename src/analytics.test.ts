import posthog from 'posthog-js';
import { applyTeamFlag, trackFeedback, trackSatisfactionAnswer } from './analytics';

jest.mock('posthog-js', () => ({
  __esModule: true,
  default: { __loaded: true, capture: jest.fn(), register: jest.fn(), unregister: jest.fn() },
}));

describe('analytics', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    posthog.__loaded = true;
  });

  it('sends the answer with where it was given', () => {
    trackSatisfactionAnswer('yes', 'rules', 'large');
    expect(posthog.capture).toHaveBeenCalledWith('satisfaction_answered', {
      answer: 'yes',
      view: 'rules',
      facility: 'large',
    });
  });

  it('sends nothing when analytics is not configured', () => {
    posthog.__loaded = false;
    trackSatisfactionAnswer('yes', 'rules', 'large');
    expect(posthog.capture).not.toHaveBeenCalled();
  });

  it('sends each feedback message once, even when the widget reports it twice', () => {
    trackFeedback('Add a print view', 'report-1');
    trackFeedback('Add a print view', 'report-1');
    trackFeedback('Add a print view', 'report-2');
    expect(posthog.capture).toHaveBeenCalledTimes(2);
    expect(posthog.capture).toHaveBeenCalledWith('feedback_submitted', {
      message: 'Add a print view',
      report_id: 'report-1',
    });
  });

  it('marks and unmarks a team browser only when asked', () => {
    applyTeamFlag('');
    expect(posthog.register).not.toHaveBeenCalled();
    applyTeamFlag('?team=on');
    expect(posthog.register).toHaveBeenCalledWith({ is_team: true });
    applyTeamFlag('?team=off');
    expect(posthog.unregister).toHaveBeenCalledWith('is_team');
  });
});
