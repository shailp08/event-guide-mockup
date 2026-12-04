self.__MIDDLEWARE_MATCHERS = [
  {
    "regexp": "^\\/event-guide-mockup(?:\\/(_next\\/data\\/[^/]{1,}))?(?:\\/((?!(?:api|_next\\/static|_next\\/image|assets|media)\\/|(?:favicon\\.ico|sw\\.js|manifest\\.webmanifest|robots\\.txt)$).*))(\\.json|\\.rsc|\\.segments\\/.+\\.segment\\.rsc)?[\\/#\\?]?$",
    "originalSource": "/((?!(?:api|_next/static|_next/image|assets|media)/|(?:favicon\\.ico|sw\\.js|manifest\\.webmanifest|robots\\.txt)$).*)"
  }
];self.__MIDDLEWARE_MATCHERS_CB && self.__MIDDLEWARE_MATCHERS_CB()