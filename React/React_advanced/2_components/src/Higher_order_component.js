import React from 'react';

// Higher-order component to add a loading spinner 

const withLoading = (WrappedComponent) => {
    return class extends React.Component {
        render() {
            const { isLoading, ...otherProps } = this.props;
            if (isLoading) {
                return <div>Laoding ....</div>;
            }

            return <WrappedComponent {...otherProps} />
        }
    };
};

// Regular component to display data

const DataDisplay = ({ data }) => {
    return <div>{ data } </div>;

}


// Enchance the DtaDispaly component with loading functioanlity

const EnchancedDtaDisplay = withLoading (DataDisplay);


class Higher_order_component extends React.Component {
    state = {
        isLoading : true,
        data : null,
    };

    componentDidMount(){
    
        // Stimulating a data fetch

        setTimeout(() => {
            this.setState ({
                isLoading : false,
                data : 'Here is the deal!',
            });
        },2000);
    }
   
    render() {
        return (
            <div className='mt-5 p-5'>
                <h1>Higher Order Component Example</h1>
                <EnchancedDtaDisplay isLoading = {this.state.isLOading} data = {this.state.data} />
            </div>
        );
    }
}

export default Higher_order_component;

// A Higher-order component(HOC) is a function in React that takes a component and returns a new component with additional props or behaviour.