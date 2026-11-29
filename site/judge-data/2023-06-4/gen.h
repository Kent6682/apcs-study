// P = {seed, n, m, k, t, order, newPermille, recentPermille, lostPermille, deadKinds, cascade}
// Builds the boxes one at a time in a hidden order. A box asks for key kinds that
// have turned up so far (the starting kinds and whatever earlier boxes hold), so
// opening the boxes in the hidden order works, unless a box is "lost".
// order: 0 = the hidden order is a random shuffle of the box numbers,
//        1 = it runs from the last box down to box 0, 2 = from box 0 upwards.
// newPermille: how often a key inside a box is a kind that has not turned up yet.
// recentPermille: how often a needed key is one of the kinds that turned up most
//                 recently, which makes long chains.
// deadKinds: this many key kinds are in no box at all.
// lostPermille: how many boxes per thousand ask for one of the dead kinds (or, when
//               there are none, for any kind at all). They stay shut, and so does
//               every box that needs a kind found only inside them.
// cascade 1: a lost box mostly holds kinds found nowhere else, so many later boxes
//            stay shut with it. cascade 0: it holds only kinds seen before, so the
//            other boxes are not affected and long chains stay whole.
// No kind is needed by more than 60 boxes; needs n * k well below 60 * m.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], m = P[2], k = P[3], t = P[4], order = P[5], newPm = P[6], recentPm = P[7], lostPm = P[8], dead = P[9], cascade = P[10];
  long long usable = m - dead;   // ids[0 .. usable - 1] may turn up; the rest never do
  int* need = new int[n * k];
  int* give = new int[n * k];
  int* uses = new int[m];
  int* ids = new int[m];
  int* pool = new int[m + 1];   // kinds that have turned up, oldest first
  int* ord = new int[n];
  long long poolSize = 0, nextNew = 0;
  for (long long i = 0; i < m; i++) { uses[i] = 0; ids[i] = (int)i; }
  for (long long i = m - 1; i > 0; i--) { long long j = pick(0, i); int tmp = ids[i]; ids[i] = ids[j]; ids[j] = tmp; }
  for (long long i = 0; i < t; i++) pool[poolSize++] = ids[nextNew++];
  for (long long i = 0; i < n; i++) ord[i] = (int)(order == 1 ? n - 1 - i : i);
  if (order == 0) for (long long i = n - 1; i > 0; i--) { long long j = pick(0, i); int tmp = ord[i]; ord[i] = ord[j]; ord[j] = tmp; }

  for (long long q = 0; q < n; q++) {
    int* req = need + (long long)ord[q] * k;
    int* got = give + (long long)ord[q] * k;
    bool lost = pick(0, 999) < lostPm;
    for (int j = 0; j < k; j++) {
      int key = -1;
      for (int attempt = 0; attempt < 40 && key < 0; attempt++) {
        int cand;
        if (lost && j == 0) cand = dead > 0 ? ids[pick(usable, m - 1)] : (int)pick(0, m - 1);
        else if (pick(0, 999) < recentPm) { long long span = poolSize < 2 * k ? poolSize : 2 * k; cand = pool[poolSize - pick(1, span)]; }
        else cand = pool[pick(0, poolSize - 1)];
        if (uses[cand] >= 60) continue;
        bool dup = false;
        for (int z = 0; z < j; z++) if (req[z] == cand) dup = true;
        if (!dup) key = cand;
      }
      long long start = pick(0, m - 1);
      for (long long step = 0; step < m && key < 0; step++) {   // rarely needed: any kind with room left
        int cand = (int)((start + step) % m);
        if (uses[cand] >= 60) continue;
        bool dup = false;
        for (int z = 0; z < j; z++) if (req[z] == cand) dup = true;
        if (!dup) key = cand;
      }
      req[j] = key;
      uses[key]++;
    }
    for (int j = 0; j < k; j++) {
      int key = -1;
      if (nextNew < usable && pick(0, 999) < (lost ? (cascade ? 900 : 0) : newPm)) {
        key = ids[nextNew++];
        pool[poolSize++] = key;
      }
      for (int attempt = 0; attempt < 40 && key < 0; attempt++) {
        int cand = pool[pick(0, poolSize - 1)];
        bool dup = false;
        for (int z = 0; z < j; z++) if (got[z] == cand) dup = true;
        if (!dup) key = cand;
      }
      for (long long step = 0; step < usable && key < 0; step++) {
        int cand = ids[step];
        bool dup = false;
        for (int z = 0; z < j; z++) if (got[z] == cand) dup = true;
        if (!dup) key = cand;
      }
      got[j] = key;
    }
  }

  out.reserve((size_t)(n * k * 14 + t * 7 + 64));
  out += std::to_string(n) + " " + std::to_string(m) + " " + std::to_string(k) + "\n";
  out += std::to_string(t);
  for (long long i = 0; i < t; i++) { out += ' '; out += std::to_string(ids[i]); }
  out += '\n';
  for (int part = 0; part < 2; part++) {
    int* a = part == 0 ? need : give;
    for (long long i = 0; i < n; i++)
      for (int j = 0; j < k; j++) { out += std::to_string(a[i * k + j]); out += (j + 1 < k ? ' ' : '\n'); }
  }
  delete[] need; delete[] give; delete[] uses; delete[] ids; delete[] pool; delete[] ord;
}
