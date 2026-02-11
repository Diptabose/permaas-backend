import { createMongoAbility, defineAbility, subject } from "@casl/ability";

const ability = defineAbility((can, cannot) => {
  can("read", "Dashboard", {
    "test.deep.nested": "bose",
  });
  can("read", "Dashboard", {
    
  })
  cannot("read", "Dashboard", {
    "test.deep.bool": false,
  });

  // can("read", "Dashboard", {
  //   play: { $elemMatch: { "name.nested": "dose" } },
  // });

  // can("read", "Dashboard", {
  //   play: {
  //     $all: [
  //       {
  //         score: {
  //           $gt: 10,
  //         },
  //       },
  //     ],
  //   },
  // });
});

/**
 * Here the Dashboard.
 * test.deep.nested === bose
 * test.deep.bool === false
 *
 * If CAN is used on the nested and CANNOT on the bool then
 * false - It behaved like AND.
 *
 *
 *
 * If CAN is used on the nested and CAN is used on the bool
 * true - It behaved like OR
 */

console.log(
  ability.can(
    "read",
    subject("Dashboard", {
      test: {
        deep: {
          nested: "bose",
          bool: false,
          three: "america",
        },
      },
      play: [
        {
          score: 20,
          name: {
            nested: "deep",
          },
        },
        {
          score: 89,
          name: {
            nested: "dose",
          },
        },
      ],
    }),
  ),
);




