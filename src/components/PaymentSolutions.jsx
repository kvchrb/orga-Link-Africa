import React from 'react';

const PaymentSolutions = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Revolutionising the Way Payments Are Made.</h1>
      <p style={styles.subtitle}>
        Whether you're retailer or a restaurant offering tableside service,<br />
        Wiseasy has the solution for you. Select from an array of our SMARTPOS solutions.
      </p>

      <div style={styles.productsContainer}>
        <div style={styles.productCard}>
          <h2 style={styles.productTitle}>
            WISEASY <span style={styles.pi}>Π</span>
          </h2>
          <h3 style={styles.productSubtitle}>On-Device AI POS</h3>
          <ul style={styles.productFeatures}>
            <li style={styles.productFeatureItem}>Powered by the cutting-edge Qualcomm QCS 6490</li>
            <li style={styles.productFeatureItem}>Highly Flexible Pneumatic Spring</li>
            <li style={styles.productFeatureItem}>Carbon-fibre Shell engineered for endurance</li>
            <li style={styles.productFeatureItem}>Quantum Dot Display for enhanced advertising displays</li>
          </ul>
          <img
            src="https://via.placeholder.com/300x200"
            alt="Wiseasy Π POS Device"
            style={styles.productImage}
          />
          <button style={styles.seeMoreButton}>See More &gt;</button>
        </div>

        <div style={styles.smallProductCard}>
          <h3 style={styles.smallProductTitle}>WISEASY T2</h3>
          <p style={styles.smallProductSubtitle}>EMV Android Tablet</p>
          <img
            src="https://via.placeholder.com/150x100"
            alt="Wiseasy T2 Tablet"
            style={styles.smallProductImage}
          />
        </div>

        <div style={styles.smallProductCard}>
          <h3 style={styles.smallProductTitle}>WISEASY P5</h3>
          <p style={styles.smallProductSubtitle}>EMV Android POS</p>
          <img
            src="https://via.placeholder.com/150x100"
            alt="Wiseasy P5 POS"
            style={styles.smallProductImage}
          />
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: 'center',
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto',
    fontFamily: 'Arial, sans-serif',
  },
  title: {
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '10px',
    color: '#333',
  },
  subtitle: {
    fontSize: '18px',
    color: '#666',
    marginBottom: '40px',
  },
  productsContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '20px',
    marginTop: '30px',
  },
  productCard: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    borderRadius: '10px',
    padding: '20px',
    textAlign: 'left',
  },
  productTitle: {
    fontSize: '32px',
    color: '#007bff',
    marginBottom: '5px',
  },
  pi: {
    fontSize: '32px',
    color: '#007bff',
  },
  productSubtitle: {
    fontSize: '24px',
    color: '#333',
    marginBottom: '20px',
  },
  productFeatures: {
    listStyleType: 'none',
    padding: 0,
    marginBottom: '20px',
  },
  productFeatureItem: {
    marginBottom: '8px',
    color: '#666',
  },
  productImage: {
    width: '100%',
    height: 'auto',
    marginBottom: '20px',
  },
  seeMoreButton: {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
  },
  smallProductCard: {
    flex: 0.45,
    backgroundColor: '#f8f9fa',
    borderRadius: '10px',
    padding: '20px',
    textAlign: 'center',
  },
  smallProductTitle: {
    fontSize: '24px',
    color: '#333',
    marginBottom: '5px',
  },
  smallProductSubtitle: {
    fontSize: '16px',
    color: '#666',
    marginBottom: '15px',
  },
  smallProductImage: {
    width: '100%',
    height: 'auto',
  },
};

export default PaymentSolutions;
