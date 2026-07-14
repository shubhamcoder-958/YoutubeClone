export const API_KEY = "AIzaSyARj3hCQXTa2DKKXXTB661FTD8-SycducA";
export const value_converter = (value)=>{
    if(value>=1000000){
        return Math.floor(value/1000000) + "M";
    }
    else if(value>=1000){
        return Math.floor(value/1000) + "K";
    
    }else{
        return value;
    }
}