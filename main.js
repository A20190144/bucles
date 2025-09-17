for(i=1; i<=5; i++){
    document.writeln("este es el paso: "+i+"<br>");
}
num=prompt("ingresa un numero");
for(i=1; i<=12; i++){
    document.writeln(num + " x "+i+" = "+(num*i)+"<br>");}

    for(i=2; i<100; i=i+2){
        document.writeln(i," ");
    }

    document.writeln("<br>");

  for(i=1; i<100; i=i+2){
        document.writeln(i," ");}

document.writeln("<br>");

  for(i=10; i<100; i++){
        document.writeln(i," ");}

document.writeln("<br>");

    for(i=1; i<=50; i++){
        if(i % 2 == 0){
            document.writeln(i," par<br>");
        }
        else{
            document.writeln(i," impar<br>");
        }
    }

    document.writeln("<br>");

    multiplo=prompt("ingresa un multiplo")
    for(i=1; i<=20          ; i++){                 
        document.writeln(i*multiplo,"<br>");
    }   
     document.writeln("<br>");
     inferior=prompt("ingresa un limite inferior");
superior=prompt("ingresa unlimite superior");
     multiplos=prompt("ingrese el multiplo");
     for(i=inferior; i<=superior; i++){
        if(i % multiplos ==0)          
        document.writeln(i,"<br>");}
    
