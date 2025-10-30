// sanity/schemaTypes/money.ts
export default {
  name: "money",
  title: "Money",
  type: "object",
  fields: [
    { name: "amount", title: "Amount", type: "number", validation: (Rule:any)=>Rule.min(0) },
    {
      name: "currency",
      title: "Currency",
      type: "string",
      options: { list: [{title:"MNT",value:"MNT"},{title:"USD",value:"USD"}], layout: "radio" },
      validation: (Rule:any)=>Rule.required(),
    },
  ],
};
