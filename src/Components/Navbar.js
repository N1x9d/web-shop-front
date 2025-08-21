import React from 'react';
import ReactDOM from 'react-dom/client';
import HomeButton from './HomeButton';

class navbar extends React.Component{
    
    categories = this.props.categories;
   
    render(){
        return (
            <nav className="navbar navbar-expand-lg navbar-light bg-light">
                <div className="container-fluid">                    
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav">
                            <HomeButton/>
                            {this.categories.map((category) =>
                                
                                    {
                                        if (category.IsSelected == true)
                                        {
                                            return (<li className="nav-item"><a className="nav-link active" href="/Home/Products/@cat.ProductType.ToString()">{category.value}</a></li>);
                                        }
                                        else
                                        {
                                            return (<li className="nav-item"><a className="nav-link" href="/Home/Products/@cat.ProductType.ToString()">{category.value}</a></li>);
                                        }
                                    }
                            )}
                        </ul>
                    </div>
                </div>
            </nav>);
            }
}
export default navbar;
<nav id="navigation">
            <div className="container">
                <div id="responsive-nav">
                    <ul className="main-nav nav navbar-nav">
                        
                        <li><a href="#">Hot Deals</a></li>
                        
                    </ul>
                </div>
            </div>
        </nav>