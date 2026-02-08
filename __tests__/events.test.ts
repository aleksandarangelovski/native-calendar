import { getEventsForUser } from '../src/services/events';

jest.mock('@react-native-firebase/auth', () => {
  return () => ({
    currentUser: { uid: 'user123' },
  });
});

const mockGet = jest.fn();

jest.mock('@react-native-firebase/firestore', () => {
  return () => ({
    collection: () => ({
      where: () => ({
        get: mockGet,
      }),
    }),
  });
});

describe('events service', () => {
  it('returns mapped events for current user', async () => {
    mockGet.mockResolvedValueOnce({
      docs: [
        {
          data: () => ({
            id: '1',
            title: 'Meet',
            date: '2026-02-08',
            userId: 'user123',
          }),
        },
        {
          data: () => ({
            id: '2',
            title: 'Call',
            date: '2026-02-09',
            userId: 'user123',
          }),
        },
      ],
    });

    const res = await getEventsForUser();
    expect(res).toHaveLength(2);
    expect(res[0].title).toBe('Meet');
  });
});
