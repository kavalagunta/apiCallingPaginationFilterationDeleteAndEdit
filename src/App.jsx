import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [products, setProducts] = useState([])
  const [originalData, setOriginalData] = useState([])
  const [editItems, setEditItems] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  const itemPerPage = 5

  // API calling
  const getApiData = async () => {
    const res = await fetch('https://dummyjson.com/products')
    const response = await res.json()

    setProducts(response.products)
    setOriginalData(response.products)
  }

  // DELETE
  const deleteItem = (itemsId) => {
    const newData = products.filter((item) => item.id !== itemsId)

    setProducts(newData)
    setOriginalData(newData)
  }

  // SEARCH
  const filterCategory = (searchString) => {

    if (searchString === "") {
      setProducts(originalData)
      return
    }

    const newFilterData = originalData.filter((items) =>
      items.category.toLowerCase().includes(searchString.toLowerCase())
    )

    setProducts(newFilterData)
    setCurrentPage(1)
  }

  // EDIT
  const editHandleData = (item) => {
    setEditItems(item)
  }

  // INPUT CHANGE
  const handleChangeInputs = (e) => {
    setEditItems({
      ...editItems,
      [e.target.name]: e.target.value
    })
  }

  // SAVE
  const saveContent = () => {

    const updatedData = products.map((item) =>
      item.id === editItems.id ? editItems : item
    )

    setProducts(updatedData)
    setOriginalData(updatedData)
    setEditItems(null)
  }

  // PAGINATION LOGIC
  const totalPages = Math.ceil(products.length / itemPerPage)

  const startIndex = (currentPage - 1) * itemPerPage
  const lastIndex = startIndex + itemPerPage

  const currentProducts = products.slice(startIndex, lastIndex)

  useEffect(() => {
    getApiData()
  }, [])

  return (
    <>

      <input
        type="text"
        placeholder='Search here...!'
        onChange={(e) => filterCategory(e.target.value)}
        style={{ marginBottom: "10px", padding: "5px" }}
      />

      <table border="1" cellPadding="4" style={{ borderCollapse: "collapse", width: "100%" }}>

        <thead>
          <tr>
            <th>ID</th>
            <th>PRICE</th>
            <th>CATEGORY</th>
            <th>IMAGE</th>
            <th>STOCK</th>
            <th>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {
            currentProducts.map((items) => (
              <tr key={items.id}>

                <td>{items.id}</td>

                <td>
                  {editItems?.id === items.id ? (
                    <input
                      name="price"
                      value={editItems.price}
                      onChange={handleChangeInputs}
                    />
                  ) : (
                    `$${items.price}`
                  )}
                </td>

                <td>
                  {editItems?.id === items.id ? (
                    <input
                      name="category"
                      value={editItems.category}
                      onChange={handleChangeInputs}
                    />
                  ) : (
                    items.category
                  )}
                </td>

                <td>
                  <img
                    src={items.images[0]}
                    alt="product"
                    style={{ width: "100px", height: "80px" }}
                  />
                </td>

                <td>
                  {editItems?.id === items.id ? (
                    <input
                      name="stock"
                      value={editItems.stock}
                      onChange={handleChangeInputs}
                    />
                  ) : (
                    items.stock
                  )}
                </td>

                <td>

                  <button
                    style={{ marginLeft: '10px', cursor: 'pointer' }}
                    onClick={() => deleteItem(items.id)}
                  >
                    DELETE
                  </button>

                  {editItems?.id === items.id ? (
                    <button
                      style={{ marginLeft: '10px', cursor: 'pointer' }}
                      onClick={saveContent}
                    >
                      SAVE
                    </button>
                  ) : (
                    <button
                      style={{ marginLeft: '10px', cursor: 'pointer' }}
                      onClick={() => editHandleData(items)}
                    >
                      EDIT
                    </button>
                  )}

                </td>

              </tr>
            ))
          }
        </tbody>

      </table>

      <br />

      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
      >
        Prev
      </button>

      &nbsp; Page {currentPage} of {totalPages} &nbsp;

      <button
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
      >
        Next
      </button>

    </>
  )
}

export default App