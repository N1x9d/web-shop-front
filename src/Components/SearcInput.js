import React from 'react';
import ReactDOM from 'react-dom/client';
import '../css/bundle.css';
import '../css/site.css';
class SearchInput extends React.Component{
    categories = this.props.categories;
    render(){
        return(
                <form>
                    <select className="input-select">
                        
                    <option value="0">All Categories</option>
                    {this.categories.map((category) => <option value={category.id + 1}>{category.value}</option>)}
                    </select>
                    <input className="input" placeholder="Search here"/>
                    <button className="search-btn">Search</button>
                </form>
        );
    }
}
export default SearchInput;