// P = {seed, n, target, L, R, mode, pct}
// target: the goal cell; -1 = a random cell other than 0; -2 = the last cell.
// mode 0: no cell sends you anywhere (S(i) = i).
// mode 1: pct per cent of the cells send you to a random cell; another 3 per cent
//         send you outside the row (below 0 or beyond n - 1, up to 10^8 away).
// mode 2: pct per cent of the cells send you a little back (1 to 50 cells to the
//         left; outside the row if that is below 0).
// mode 3: pct per cent of the cells send you a little forward (1 to 50 cells to
//         the right; outside the row if that is beyond n - 1).
// mode 4: every cell (but 0 and the goal) sends you to a cell that sends you on
//         again: pairs i <-> i + 1. Being sent on a second time must not happen.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], target = P[2], L = P[3], R = P[4], mode = P[5], pct = P[6];
  if (target == -1) target = pick(1, n - 1);
  if (target == -2) target = n - 1;
  out.reserve((size_t)(n * 8 + 64));
  out += std::to_string(n) + " " + std::to_string(target) + " " + std::to_string(L) + " " + std::to_string(R) + "\n";
  for (long long i = 0; i < n; i++) {
    long long v = i;
    if (i != 0 && i != target) {
      if (mode == 1) {
        long long roll = pick(1, 100);
        if (roll <= pct) v = pick(0, n - 1);
        else if (roll <= pct + 3) v = pick(0, 1) ? -pick(1, 100000000) : pick(n, 100000000);
      } else if (mode == 2) {
        if (pick(1, 100) <= pct) v = i - pick(1, 50);
      } else if (mode == 3) {
        if (pick(1, 100) <= pct) v = i + pick(1, 50);
      } else if (mode == 4) {
        long long mate = (i % 2 == 1) ? i + 1 : i - 1;
        if (mate >= 1 && mate < n && mate != target) v = mate;
      }
    }
    out += std::to_string(v);
    out += (i + 1 < n ? ' ' : '\n');
  }
}
