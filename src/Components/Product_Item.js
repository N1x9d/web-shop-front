import React from 'react';
import ReactDOM from 'react-dom/client';

class ProductItem extends React.Component{
    render(){
        return (
            <div className="col-md-4 col-xs-6">
                <div className="product">
                    <div className="product-img">
                        <img src={this.props.product.url} alt=""/>
                    </div>
                    <div className="product-body">
                        <p className="product-category">{this.props.ProductType}</p>
                        <h3 className="product-name"><a href="/Home/Product?ProductId=@Model.Id">@{this.props.product.Brand} {this.props.product.Model}</a></h3>
                        <h4 className="product-price">${this.props.product.Price} <del className="product-old-price">${this.props.product.Price}</del></h4>
                        <div className="product-rating">
                        </div>
                        <div className="product-btns">
                            <button className="add-to-wishlist"><i className="fa fa-heart-o"></i><span className="tooltipp">add to wishlist</span></button>
                            <button className="add-to-compare"><i className="fa fa-exchange"></i><span className="tooltipp">add to compare</span></button>
                            <button className="quick-view"><i className="fa fa-eye"></i><span className="tooltipp">quick view</span></button>
                        </div>
                    </div>
                    <div className="add-to-cart">
                        <button className="add-to-cart-btn"><i className="fa fa-shopping-cart"></i> add to cart</button>
                    </div>
                </div>
            </div>
        );
    }
}
export default ProductItem;