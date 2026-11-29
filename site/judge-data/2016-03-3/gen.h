// P = {seed, n, maxR, maxLen, mode}
// mode 0: random segments: L at random in [0, maxR - 1], length at random in [0, maxLen].
// mode 1: segments that just touch: [0, a], [a, 2a], ... with a = maxLen, in a random order.
// mode 2: nested segments: every one lies inside the one before.
// mode 3: a staircase of overlapping segments: each starts in the middle of the one before.
// mode 4: segments of length 0 (single points) and a few long ones.
// mode 5: nearly the whole line: L in [0, maxLen], R in [maxR - 1 - maxLen, maxR - 1].
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], maxR = P[2], maxLen = P[3], mode = P[4];
  long long* l = new long long[n];
  long long* r = new long long[n];
  for (long long i = 0; i < n; i++) {
    if (mode == 0) { l[i] = pick(0, maxR - 1); r[i] = l[i] + pick(0, maxLen); }
    else if (mode == 1) { l[i] = i * maxLen; r[i] = (i + 1) * maxLen; }
    else if (mode == 2) { l[i] = i; r[i] = maxR - 1 - i; }
    else if (mode == 3) { l[i] = i * (maxLen / 2); r[i] = l[i] + maxLen; }
    else if (mode == 4) { l[i] = pick(0, maxR - 1); r[i] = (pick(0, 99) == 0) ? l[i] + pick(0, maxLen) : l[i]; }
    else { l[i] = pick(0, maxLen); r[i] = maxR - 1 - pick(0, maxLen); }
    if (r[i] > maxR - 1) r[i] = maxR - 1;
    if (l[i] > r[i]) l[i] = r[i];
  }
  for (long long i = n - 1; i >= 1; i--) {
    long long o = pick(0, i);
    long long t = l[i]; l[i] = l[o]; l[o] = t;
    t = r[i]; r[i] = r[o]; r[o] = t;
  }
  out.reserve((size_t)(n * 18 + 16));
  out += std::to_string(n) + "\n";
  for (long long i = 0; i < n; i++) out += std::to_string(l[i]) + " " + std::to_string(r[i]) + "\n";
  delete[] l;
  delete[] r;
}
