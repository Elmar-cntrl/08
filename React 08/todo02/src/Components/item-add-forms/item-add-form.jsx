import React, { Component } from 'react';
import './item-add.css';

export default class ItemAddForm extends Component {
    ////////////////////////////////////////////////////////////////////////////////
    onSubmit = (e) => {
        e.preventDefault();
        this.props.onItemAdded('Hello world');
    };
    ////////////////////////////////////////////////////////////////////////////////

    render() {
        return (
            <form
                className="item-add-form"
                onSubmit={this.onSubmit}
            >
                <button
                    className="btn btn-outline-secondary"
                >
                    Add Item
                </button>
            </form>
        );
    }
}
