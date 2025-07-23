import Sum from "../Sum";

test("Should return sum of 2 number", ()=>{

    const res = Sum(1, 2);

    expect(res).toBe(3);
})