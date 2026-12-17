/// <reference types="jest" />
import { LeaderboardService } from './leaderboard.service';

const exec = <T>(v: T) => ({
  lean: () => ({ exec: jest.fn().mockResolvedValue(v) }),
});

const member = (id: string, first: string) => ({
  _id: id,
  firstName: first,
  lastName: 'X',
  email: `${first.toLowerCase()}@x.com`,
  courseIds: ['c1'],
});

function setup(members: unknown[], progress: unknown[]) {
  const users = { listMembers: jest.fn().mockResolvedValue(members) };
  const model = { find: jest.fn().mockReturnValue(exec(progress)) };
  const service = new LeaderboardService(
    users as any,
    model as any,
    () => new Date('2026-12-03T10:00:00Z'),
  );
  return { service, users, model };
}

const row = (userId: string, key: string, at: string) => ({
  userId,
  key,
  type: 'video',
  updatedAt: new Date(at),
});

describe('LeaderboardService.getLeaderboard', () => {
  it('only looks at approved members and only completed progress rows', async () => {
    const { service, users, model } = setup([member('u1', 'Ana')], []);
    await service.getLeaderboard();
    expect(users.listMembers).toHaveBeenCalledWith('approved');
    expect(model.find).toHaveBeenCalledWith({
      userId: { $in: ['u1'] },
      completed: true,
    });
  });

  it('returns each member with their completed keys, totals, streak and last activity', async () => {
    const { service } = setup(
      [member('u1', 'Ana')],
      [
        row('u1', 'v1', '2026-12-02T05:00:00Z'),
        row('u1', 'v2', '2026-12-03T05:00:00Z'),
      ],
    );
    const [ana] = await service.getLeaderboard();
    expect(ana).toMatchObject({
      userId: 'u1',
      name: 'Ana X',
      email: 'ana@x.com',
      courseIds: ['c1'],
      totalCompleted: 2,
      streak: { current: 2, longest: 2 },
    });
    expect(ana.completedKeys.sort()).toEqual(['v1', 'v2']);
    expect(ana.lastActiveAt).toEqual(new Date('2026-12-03T05:00:00Z'));
  });

  it('a key completed under two types counts once', async () => {
    const { service } = setup(
      [member('u1', 'Ana')],
      [
        row('u1', 'v1', '2026-12-03T05:00:00Z'),
        { ...row('u1', 'v1', '2026-12-03T06:00:00Z'), type: 'quiz' },
      ],
    );
    const [ana] = await service.getLeaderboard();
    expect(ana.totalCompleted).toBe(1);
  });

  it('includes members with no progress (zeros, lastActiveAt null)', async () => {
    const { service } = setup([member('u1', 'Ana')], []);
    const [ana] = await service.getLeaderboard();
    expect(ana).toMatchObject({
      totalCompleted: 0,
      lastActiveAt: null,
      streak: { current: 0, longest: 0 },
    });
  });

  it('ranks by total completed, then by current streak', async () => {
    const { service } = setup(
      [member('a', 'Ana'), member('b', 'Ben'), member('c', 'Cy')],
      [
        row('a', 'k1', '2026-12-03T05:00:00Z'),
        row('b', 'k1', '2026-12-03T05:00:00Z'),
        row('b', 'k2', '2026-12-02T05:00:00Z'),
        row('c', 'k1', '2026-11-01T05:00:00Z'),
        row('c', 'k2', '2026-11-02T05:00:00Z'),
      ],
    );
    const names = (await service.getLeaderboard()).map((r) => r.name);
    expect(names).toEqual(['Ben X', 'Cy X', 'Ana X']); // Ben/Cy tie on 2 → Ben has the live streak
  });

  it('skips the DB query when there are no members', async () => {
    const { service, model } = setup([], []);
    await expect(service.getLeaderboard()).resolves.toEqual([]);
    expect(model.find).not.toHaveBeenCalled();
  });
});
