// P = {seed, n, mode, maxH, maxP}
// mode 0: heights at random in [1, maxH], benches at random in [0, maxP].
// mode 1: heights fall all the way from maxH (every one lower than the one before);
//         benches at random in [0, maxP]. Everybody in front may block somebody later.
// mode 2: heights rise all the way up to maxH; benches at random.
// mode 3: everybody is maxH tall; benches at random (equal heights do not block).
// mode 4: heights fall inside blocks of random length and jump up between blocks.
// mode 5: heights fall like in mode 1; the bench of person i lifts the eyes to the
//         height of a random person in front, or 1 below it, or 1 above it.
// (modes 1, 2 and 5 need maxH >= 2n.)
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], mode = P[2], maxH = P[3], maxP = P[4];
  long long* h = new long long[n];
  long long* p = new long long[n];
  long long step = maxH / (n + 1);
  if (step < 1) step = 1;
  for (long long i = 0; i < n; i++) {
    if (mode == 1 || mode == 5) h[i] = maxH - i * step - pick(0, step - 1);
    else if (mode == 2) h[i] = maxH - (n - 1 - i) * step - pick(0, step - 1);
    else if (mode == 3) h[i] = maxH;
    else h[i] = pick(1, maxH);
    if (h[i] < 1) h[i] = 1;
    p[i] = pick(0, maxP);
  }
  if (mode == 4) {
    for (long long i = 0; i < n;) {
      long long len = pick(1, 3000), top = pick(maxH / 2, maxH), drop = pick(1, 50);
      for (long long j = 0; j < len && i < n; j++, i++) { h[i] = top - j * drop; if (h[i] < 1) h[i] = 1; }
    }
  }
  if (mode == 5) {
    for (long long i = 1; i < n; i++) {
      long long target = h[pick(0, i - 1)] + pick(-1, 1);
      p[i] = target - h[i];
      if (p[i] < 0) p[i] = 0;
      if (p[i] > 10000000) p[i] = 10000000;
    }
    p[0] = 0;
  }
  out.reserve((size_t)(n * 18 + 32));
  out += std::to_string(n) + "\n";
  for (long long i = 0; i < n; i++) { out += std::to_string(h[i]); out += (i + 1 < n ? ' ' : '\n'); }
  for (long long i = 0; i < n; i++) { out += std::to_string(p[i]); out += (i + 1 < n ? ' ' : '\n'); }
  delete[] h;
  delete[] p;
}
