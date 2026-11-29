// P = {seed, K, L, len, mode, noise}
// The letter set is the first K letters of "bdfhjlnprt", so a, c, e, ... are outside it.
// mode 0: S uses every letter of the set at random. Only used when there are more
//         words of length L than places in S, so some word is certainly missing.
// mode 1: S never uses the last letter of the set, so every word with that letter is missing.
// mode 2: S is the first letter repeated.
// mode 3: like mode 1, but the last letter does appear, always followed by a letter outside the set.
// mode 4: S is the first `len` words of length L in dictionary order, written one
//         after another (so S has len * L letters). Every one of them is present,
//         and trying candidates from the smallest takes at least `len` tries. The
//         caller keeps `len` small enough that no word starts with the last letter,
//         so the word made only of the last letter is certainly missing.
// mode 5: like mode 4, but a letter outside the set is put in the middle of every
//         word, so none of them really appears. A program that just skips such
//         letters would think they all do.
// noise: per thousand, a letter outside the set is put in.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  const char* SET = "bdfhjlnprt";
  const char* OUTSIDE = "acegikmoqs";
  long long K = P[1], L = P[2], len = P[3], mode = P[4], noise = P[5];
  out.append(SET, (size_t)K);
  out += "\n" + std::to_string(L) + "\n";
  if (mode == 4 || mode == 5) {
    for (long long w = 0; w < len; w++) {
      char buf[9];
      long long v = w;
      for (long long i = L - 1; i >= 0; i--) { buf[i] = SET[v % K]; v /= K; }
      if (mode == 5 && L > 1) { out.append(buf, (size_t)(L / 2)); out += OUTSIDE[w % 10]; out.append(buf + L / 2, (size_t)(L - L / 2)); }
      else out.append(buf, (size_t)L);
    }
    out += '\n';
    return;
  }
  long long usable = (mode == 1 || mode == 3) ? (K > 1 ? K - 1 : 1) : K;
  for (long long i = 0; i < len; i++) {
    if (pick(0, 999) < noise) { out += OUTSIDE[pick(0, 9)]; continue; }
    if (mode == 2) { out += SET[0]; continue; }
    if (mode == 3 && K > 1 && i + 1 < len && pick(0, 49) == 0) { out += SET[K - 1]; out += OUTSIDE[pick(0, 9)]; i++; continue; }
    out += SET[pick(0, usable - 1)];
  }
  out += "\n";
}
