function countFrequencies(items) 
    {
    const freq = new Map();

    for(const item of items) 
        {
        freq.set(item, (freq.get(item) || 0) + 1);
        }

    const arr = Array.from(freq.entries());

    arr.sort((a, b) => 
        {
        if(b[1] !== a[1]) return b[1] - a[1];

        return a[0] < b[0] ? -1 : 1;
        });

    return arr;
    }

function topKFrequent(items, k) 
    {
    if(k <= 0)
        return [];

    const sorted = countFrequencies(items);
    return sorted.slice(0, k);
    }

function runTests() 
    {
    // normal case
    console.assert(JSON.stringify(countFrequencies(["a","b","a"])) === JSON.stringify([["a",2],["b",1]]));

    // empty input
    console.assert(JSON.stringify(countFrequencies([])) === JSON.stringify([]));

    // k = 0
    console.assert(JSON.stringify(topKFrequent(["a","b"], 0)) === JSON.stringify([]));

    // k larger than distinct items
    console.assert(topKFrequent(["a","b"], 10).length === 2);

    // tie case (alphabetical ordering matters)
    console.assert(JSON.stringify(countFrequencies(["b","a"])) === JSON.stringify([["a",1],["b",1]]));

    // plausible mistake test (ordering check)
    console.assert(JSON.stringify(countFrequencies(["a","a","b","b","c"]))[0][0] === "a");
    }

runTests();
