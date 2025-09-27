function deleteTwoProperties(obj, propOne, propTwo) {
    delete obj[propOne]
    delete obj[propTwo]
    return obj
}

//check
console.log(deleteTwoProperties({name: "Sandro", age: 20, height: 182}, "age", "height"))

function createLeaderBoard(arr) {
    arr.sort((a, b) => b.score - a.score)
    for(let i = 0; i < arr.length; i++) {
        arr[i]["rank"] = i + 1 
    }
    return arr
}

//check
console.log(createLeaderBoard(
  [{ name: "Ana", score: 50 },
  { name: "Nika", score: 80 },
  { name: "Luka", score: 70 }]))

function longestTitle(arr) {
    arr.sort((a, b) => b.title.length - a.title.length) 
    return arr[0]
}

//check
console.log(longestTitle(
    [{ title: "Up", year: 2009 }, { title: "The Lord of the Rings", year: 2001 }]))


function averageAgeInDepartments(arr) {
    const averageArr = arr.reduce((prev, next) => {
        for(let key in prev) {
            if(prev[key].dept === next.dept) {
                prev[key].sumAge += next.age
                prev[key].count += 1
                return prev
            }
        }
        prev.push({dept: next.dept, sumAge: next.age, count: 1})
        return prev
    }, [])
    return averageArr.reduce((prev, next) => {
        prev[next.dept] = next.sumAge / next.count
        return prev
    }, {})
}

//check
console.log(averageAgeInDepartments( 
[ { name: "Ana", dept: "HR", age: 25 },
  { name: "Nika", dept: "IT", age: 30 },
  { name: "Luka", dept: "IT", age: 22 }]))


function countWordsInComments(arr) {
    return arr.reduce((prev, next) => {
        prev += countComments(next.comment)
        return prev
    }, 0)
}

function countComments(word) {
    const arg = word.trim()
    if(arg === "") return 0
    let num = 0
    for(let i = 0; i < arg.length; i++) {
        if(arg[i] === " ") num++
    }
    return num + 1
}

//check
console.log(countWordsInComments(
[{ id:1, comment:"Hello world" }, 
  { id:2, comment:"This is great!" },
  { id:3, comment:"" }
]))