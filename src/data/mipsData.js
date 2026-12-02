export const instructions = [
  { name:"add", format:"R", assembly:"add $t0, $t1, $t2", opcode:"000000", funct:"100000", description:"Suma dos registros y almacena el resultado en el registro destino.", signals:{RegDst:1,ALUSrc:0,MemtoReg:0,RegWrite:1,MemRead:0,MemWrite:0,Branch:0,Jump:0}, fields:[["op","000000"],["rs","01001"],["rt","01010"],["rd","01000"],["shamt","00000"],["funct","100000"]] },
  { name:"sub", format:"R", assembly:"sub $t0, $t1, $t2", opcode:"000000", funct:"100010", description:"Resta el contenido de rt al contenido de rs.", signals:{RegDst:1,ALUSrc:0,MemtoReg:0,RegWrite:1,MemRead:0,MemWrite:0,Branch:0,Jump:0}, fields:[["op","000000"],["rs","01001"],["rt","01010"],["rd","01000"],["shamt","00000"],["funct","100010"]] },
  { name:"slt", format:"R", assembly:"slt $t0, $t1, $t2", opcode:"000000", funct:"101010", description:"Escribe 1 en rd cuando el valor con signo de rs es menor que el de rt; de lo contrario escribe 0.", signals:{RegDst:1,ALUSrc:0,MemtoReg:0,RegWrite:1,MemRead:0,MemWrite:0,Branch:0,Jump:0}, fields:[["op","000000"],["rs","01001"],["rt","01010"],["rd","01000"],["shamt","00000"],["funct","101010"]] },
  { name:"or", format:"R", assembly:"or $t0, $t1, $t2", opcode:"000000", funct:"100101", description:"Realiza OR bit a bit entre dos registros.", signals:{RegDst:1,ALUSrc:0,MemtoReg:0,RegWrite:1,MemRead:0,MemWrite:0,Branch:0,Jump:0}, fields:[["op","000000"],["rs","01001"],["rt","01010"],["rd","01000"],["shamt","00000"],["funct","100101"]] },
  { name:"and", format:"R", assembly:"and $t0, $t1, $t2", opcode:"000000", funct:"100100", description:"Realiza AND bit a bit entre dos registros.", signals:{RegDst:1,ALUSrc:0,MemtoReg:0,RegWrite:1,MemRead:0,MemWrite:0,Branch:0,Jump:0}, fields:[["op","000000"],["rs","01001"],["rt","01010"],["rd","01000"],["shamt","00000"],["funct","100100"]] },
  { name:"addi", format:"I", assembly:"addi $t0, $t1, 12", opcode:"001000", funct:"—", description:"Suma un registro con un inmediato extendido con signo.", signals:{RegDst:0,ALUSrc:1,MemtoReg:0,RegWrite:1,MemRead:0,MemWrite:0,Branch:0,Jump:0}, fields:[["op","001000"],["rs","01001"],["rt","01000"],["imm","0000000000001100"]] },
  { name:"slti", format:"I", assembly:"slti $t0, $t1, -4", opcode:"001010", funct:"—", description:"Compara con signo un registro y un inmediato; escribe 1 si rs es menor.", signals:{RegDst:0,ALUSrc:1,MemtoReg:0,RegWrite:1,MemRead:0,MemWrite:0,Branch:0,Jump:0}, fields:[["op","001010"],["rs","01001"],["rt","01000"],["imm","1111111111111100"]] },
  { name:"andi", format:"I", assembly:"andi $t0, $t1, 255", opcode:"001100", funct:"—", description:"Realiza AND bit a bit con un inmediato extendido con ceros.", signals:{RegDst:0,ALUSrc:1,MemtoReg:0,RegWrite:1,MemRead:0,MemWrite:0,Branch:0,Jump:0}, fields:[["op","001100"],["rs","01001"],["rt","01000"],["imm","0000000011111111"]] },
  { name:"ori", format:"I", assembly:"ori $t0, $t1, 255", opcode:"001101", funct:"—", description:"Realiza OR bit a bit con un inmediato extendido con ceros.", signals:{RegDst:0,ALUSrc:1,MemtoReg:0,RegWrite:1,MemRead:0,MemWrite:0,Branch:0,Jump:0}, fields:[["op","001101"],["rs","01001"],["rt","01000"],["imm","0000000011111111"]] },
  { name:"sw", format:"I", assembly:"sw $t0, 4($t1)", opcode:"101011", funct:"—", description:"Almacena en memoria el contenido de rt en la dirección base más el desplazamiento.", signals:{RegDst:"X",ALUSrc:1,MemtoReg:"X",RegWrite:0,MemRead:0,MemWrite:1,Branch:0,Jump:0}, fields:[["op","101011"],["rs","01001"],["rt","01000"],["imm","0000000000000100"]] },
  { name:"lw", format:"I", assembly:"lw $t0, 4($t1)", opcode:"100011", funct:"—", description:"Lee una palabra de memoria y la escribe en rt.", signals:{RegDst:0,ALUSrc:1,MemtoReg:1,RegWrite:1,MemRead:1,MemWrite:0,Branch:0,Jump:0}, fields:[["op","100011"],["rs","01001"],["rt","01000"],["imm","0000000000000100"]] },
  { name:"beq", format:"I", assembly:"beq $t1, $t2, etiqueta", opcode:"000100", funct:"—", description:"Compara dos registros; si son iguales, selecciona la dirección de destino del branch.", signals:{RegDst:"X",ALUSrc:0,MemtoReg:"X",RegWrite:0,MemRead:0,MemWrite:0,Branch:1,Jump:0}, fields:[["op","000100"],["rs","01001"],["rt","01010"],["imm","0000000000000010"]] },
  { name:"j", format:"J", assembly:"j etiqueta", opcode:"000010", funct:"—", description:"Actualiza el contador de programa con la dirección de salto formada por el índice de 26 bits.", signals:{RegDst:"X",ALUSrc:"X",MemtoReg:"X",RegWrite:0,MemRead:0,MemWrite:0,Branch:0,Jump:1}, fields:[["op","000010"],["index","00000000000000000000000001"]] },
];

export const modules = [
  ["Contador de programa (PC)","Mantiene la dirección de la instrucción actual."],
  ["Memoria de instrucciones","Entrega la instrucción de 32 bits."],
  ["Unidad de control","Decodifica el opcode y genera señales de control."],
  ["Banco de registros","Lee dos registros y escribe un resultado."],
  ["Extensor de signo","Extiende el inmediato conservando su signo."],
  ["ALU","Ejecuta operaciones aritméticas y lógicas."],
  ["Memoria de datos","Lee o escribe palabras para lw y sw."],
  ["Sumador PC + 4","Calcula la dirección secuencial siguiente."],
  ["Sumador de branch","Calcula la dirección destino de beq."],
  ["Multiplexores","Seleccionan las rutas de datos según el control."]
];

export const validationCases = [
  ["beq","Comparación igual","Branch tomado","Pendiente"],
  ["beq","Comparación diferente","Continuar con PC + 4","Pendiente"],
  ["slt","rs menor que rt","rd = 1","Pendiente"],
  ["slt","rs mayor o igual que rt","rd = 0","Pendiente"],
  ["slti","Inmediato negativo","Comparación con signo","Pendiente"],
  ["addi","Inmediato negativo","Suma con signo","Pendiente"],
  ["andi","Bit 15 del inmediato = 1","Máscara lógica","Pendiente"],
  ["ori","Bit 15 del inmediato = 1","Máscara lógica","Pendiente"],
  ["add","Destino $zero","Registro $zero conserva 0","Pendiente"]
];