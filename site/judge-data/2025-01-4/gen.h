// P = {seed, n, k, xmax, mode}
// mode 0: random positions in [0, xmax]. mode 1: everybody at the same place.
// mode 2: two crowds far apart plus scattered people. mode 3: evenly spaced.
// mode 4: half at 0 and half at xmax.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], k = P[2], xmax = P[3], mode = P[4];
  out += std::to_string(n) + " " + std::to_string(k) + "\n";
  long long same = pick(0, xmax);
  for (long long i = 0; i < n; i++) {
    long long x;
    if (mode == 1) x = same;
    else if (mode == 2) {
      long long w = pick(0, 9);
      if (w < 4) x = xmax / 10 + pick(0, 1000);
      else if (w < 8) x = xmax - xmax / 10 - pick(0, 1000);
      else x = pick(0, xmax);
    } else if (mode == 3) x = (n > 1) ? xmax * i / (n - 1) : 0;
    else if (mode == 4) x = pick(0, 1) ? 0 : xmax;
    else x = pick(0, xmax);
    out += std::to_string(x);
    out += (i + 1 < n ? ' ' : '\n');
  }
}
