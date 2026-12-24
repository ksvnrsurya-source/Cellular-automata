let cell = [1,0,1,0,0]
for(let g = 1; g<5 ; g++){

    let newgen = []

	for(let i = 1 ; i <= cell.length ; i++){
		left = cell[i-1]
		right = cell[i + 1]
		if(left == 1 && right == 1){
			newgen.push(1) 
		}
		else{
			newgen.push(0)
		}

	console.log(newgen)
	cell = newgen
	}
console.log(g)



}