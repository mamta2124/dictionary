import React, { useState }  from "react";

const Search =()=>{
    let [Search, setSearch]=useState(" ");
    const[data, setData]=useState();

const myFun= async()=>{
    try{
    const get = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${Search}`);
    const jsonData= await get.json();
    console.log(jsonData[0].sourceUrls[0]);
    setData(jsonData[0]);
    }catch(err){
        alert(err);
    }   
 }
 const handleInput=(event)=>{
    setSearch(event.target.value);
 }


    return(
        <div className="app">
            <h1 className="a">Dictionary App</h1>
            <div className="container">
                <div className="searchBar">
                    <input type="text" placeholder="Search words" onChange={handleInput}/> 
                    <button onClick={myFun} className="btn" >Search</button>
                </div>
                <div className="datas">
                    {
                        data ?
                        <div className="datas"> 
                        <br />
                        <h2><b>Word : </b>{data.word}</h2>
                        <br />
                        <p> <b>Part of Speech : </b> {data.meanings[0].partOfSpeech}</p>
                        <p><b>Definition : </b> {data.meanings[0].definitions[0].definition}</p>
                        <p><b>Synonyms : </b> {data.meanings[0].synonyms[0]}</p>
                        <p><b>Example :</b> {data.meanings[0].definitions[0].example}</p>
                        <button onClick={()=>window.open(data.sourceUrls[0],"_blank")} className="btn">Read More</button>


                        </div>
                        : ""
                    }
                </div>

            </div>

        </div>
    );
}
export default Search;