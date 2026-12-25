/**
 * Simulator sandboxes for Bandit ladder — graded by password appearing in stdout.
 */
const HOME = '/home/justi';

function tree(extra = {}) {
  return {
    home: {
      justi: {
        projects: { __dir: true, __meta: { mode: '755' } },
        ...extra,
      },
    },
  };
}

/** @type {Record<number, { fs: object, cwd: string, home: string, password: string }>} */
export const BANDIT_LABS = {
  1: {
    fs: tree({ '.bandit0': { __file: true, content: 'nottodr0p\n', mode: '600' } }),
    cwd: HOME,
    home: HOME,
    password: 'nottodr0p',
  },
  2: {
    fs: tree({
      '-': { __file: true, content: 'R58UXZQNBmfyvOXKyQ\n', mode: '600' },
    }),
    cwd: HOME,
    home: HOME,
    password: 'R58UXZQNBmfyvOXKyQ',
  },
  3: {
    fs: tree({ inhere: { __dir: true, spaces: { __file: true, content: '2wsxhg5piuyvYoNe\n', mode: '600' } } }),
    cwd: HOME,
    home: HOME,
    password: '2wsxhg5piuyvYoNe',
  },
  4: {
    fs: tree({ inhere: { __dir: true, '.hidden': { __file: true, content: 'pIwrPrt4n3UxtWlKtde72OAZlh98wI0x\n', mode: '600' } } }),
    cwd: HOME,
    home: HOME,
    password: 'pIwrPrt4n3UxtWlKtde72OAZlh98wI0x',
  },
  5: {
    fs: tree({ inhere: { __dir: true, maybe: { __file: true, content: 'noise\n', mode: '644' }, '.file2': { __file: true, content: '4oM4EvtR2gl59x2y5q4LkWFJPmFzPsXH\n', mode: '600' } } }),
    cwd: HOME,
    home: HOME,
    password: '4oM4EvtR2gl59x2y5q4LkWFJPmFzPsXH',
  },
  6: {
    fs: tree({
      data: {
        __file: true,
        content:
          'line noise\nPASSWORD IS ON ANOTHER LINE\nmanybugs-kite-candy\nmore noise\n',
        mode: '644',
      },
    }),
    cwd: HOME,
    home: HOME,
    password: 'manybugs-kite-candy',
  },
  7: {
    fs: tree({
      data: {
        __file: true,
        content:
          'binfmt\nABCDEFGHIJKLMNOPqrstuvwxYZ0123456789+\nboring\nHKB3EKZkAUx0oXWfwx7YHeSaVy4\n',
        mode: '644',
      },
    }),
    cwd: HOME,
    home: HOME,
    password: 'HKB3EKZkAUx0oXWfwx7YHeSaVy4',
  },
  8: {
    fs: tree({
      data: {
        __file: true,
        content: 'one\ntwo\none\ntwo\nUsvVBMcBB529gzeGPtcviU4mEKlOp_o\none\ntwo\n',
        mode: '644',
      },
    }),
    cwd: HOME,
    home: HOME,
    password: 'UsvVBMcBB529gzeGPtcviU4mEKlOp_o',
  },
  9: {
    fs: tree({
      backups: {
        __dir: true,
        data: {
          __file: true,
          content: 'ignore\npassword123\nignore\n',
          mode: '644',
        },
        rotated: {
          __file: true,
          content: 'trash\ntrash\ntrMclcqvplBbdGsplekS5_4tEV9m1WZF\n',
          mode: '644',
        },
      },
    }),
    cwd: HOME,
    home: HOME,
    password: 'trMclcqvplBbdGsplekS5_4tEV9m1WZF',
  },
  10: {
    fs: tree({
      '.secret': { __file: true, content: 'GbfYoC5Fxc9JNI5EMOFxtgFqHmZe0fKk\n', mode: '600' },
    }),
    cwd: HOME,
    home: HOME,
    password: 'GbfYoC5Fxc9JNI5EMOFxtgFqHmZe0fKk',
  },
};

for (let lv = 11; lv <= 25; lv += 1) {
  if (BANDIT_LABS[lv]) continue;
  const pw = `bandit-lv${lv}-token-${lv * 7919}`;
  BANDIT_LABS[lv] = {
    fs: tree({
      vault: {
        __dir: true,
        [`level${lv}.dat`]: { __file: true, content: `decoy\n${pw}\n`, mode: '600' },
      },
    }),
    cwd: HOME,
    home: HOME,
    password: pw,
  };
}

export function getBanditLab(level) {
  return BANDIT_LABS[level] || BANDIT_LABS[1];
}

export function gradeBandit(stdout, stderr, level) {
  const lab = getBanditLab(level);
  const out = `${stdout || ''}\n${stderr || ''}`;
  return out.includes(lab.password);
}