

const products = [
  { name: "Tarjeta Gráfica RTX 4060", desc: "8GB GDDR6, ideal para gaming 1080p", url: 'https://m.media-amazon.com/images/I/71t1ClD2EtL.jpg' },
  { name: "Ryzen 5 5600X", desc: "6 núcleos, excelente rendimiento",  url: 'https://http2.mlstatic.com/D_NQ_NP_919738-MLV80773695811_112024-O.webp' },
  { name: "Placa Madre B550", desc: "PCIe 4.0, soporte AM4", url: 'https://asset.msi.com/resize/image/global/product/product_3_20200525104027_5ecb301b380d4.png62405b38c58fe0f07fcef2367d8a9ba1/1024.png'}
];

export const Jumbotron = () => {
  return (
    <div className="p-5 mb-4 bg-body-tertiary rounded-3">
      <div className="container-fluid py-5">
        <h1 className="display-5 fw-bold">Catalogo</h1>

        <div className="row mt-4">
          {products.map((item, index) => (
            <div className="col-12 col-md-4" key={index}>
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  {item.url && (
                    <img 
                      src={item.url} 
                      alt={item.name} 
                      className="img-fluid rounded mb-3"
                    />
                  )}
                  <h5 className="card-title fw-bold">{item.name}</h5>
                  <p className="card-text">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        
      </div>
    </div>
  );
};

export default Jumbotron;