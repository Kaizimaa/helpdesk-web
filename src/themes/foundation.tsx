enum Spaces {
  x0 = 0,
  x4 = 4,
  x8 = 8,
  x12 = 12,
  x16 = 16,
  x20 = 20,
  x24 = 24,
  x28 = 28,
  x32 = 32,
  x36 = 36,
  x40 = 40,
  x44 = 44,
  x48 = 48,
  x52 = 52,
  x56 = 56,
  x60 = 60,
  x64 = 64,
  x68 = 68,
  x72 = 72,
}

enum CornerRadius {
  cornerRadius5 = 5,
  cornerRadius10 = 10,
  cornerRadius15 = 15,
  cornerRadius20 = 20,
}

enum FontSize {
  small = 12,
  normal = 14,
  large = 16,
  extraLarge = 18,
  heading = 30,
}

enum FontWeight {
  regular = 400,
  medium = 500,
  semiBold = 600,
  bold = 700,
}

enum Heading {
  h1 = 1,
  h2 = 2,
  h3 = 3,
  h4 = 4,
  h5 = 5,
}

enum BgGradient {
  blueRed = 'linear-gradient(90deg, rgba(18,25,144,1) 0%, rgba(247,106,30,1) 100%)',
  grayWhite = 'linear-gradient(90deg, rgba(193,191,224,1) 0%, rgba(255,255,255,1) 100%)',
}

enum BoxShadow {
  default = '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
}

export { Spaces, FontSize, FontWeight, CornerRadius, Heading, BgGradient, BoxShadow };
