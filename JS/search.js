storeAndReset=()=>{
    localStorage.setItem("searchedTerm",document.getElementById("search").value.toLowerCase())
    document.getElementById("search").value=""
    window.location.href="All Books.html"
}
searching=()=>{
    // hidding no data found box
    document.getElementById("noDataFound").style.display="none"
    //clear inner html of data list
    document.getElementById("searchBooks").innerHTML=""
     allBooksData=JSON.parse(localStorage.getItem("BooksData"))
    if(allBooksData===null || allBooksData.length===0){
        return;
    }
    else{
        //convert text into camelcase
        intoCamelCaseConverter=(para)=>{
         var words=(para).split(' ');
            for(var j=0;j<words.length;j++){
                words[j]=words[j].charAt(0).toUpperCase() + words[j].slice(1);
            }
            return words.join(' ')
          }
          optionCreator=(valueForOption)=>{
            var creatingOption=document.createElement("option")
                creatingOption.value=intoCamelCaseConverter(valueForOption);
                document.getElementById("searchBooks").appendChild(creatingOption)
          }
          for(var i=0;i<allBooksData.length;i++){
              optionCreator(allBooksData[i].bookName)
              optionCreator(allBooksData[i].authorName)
              optionCreator(allBooksData[i].bookCategory)
          }
    }
}


