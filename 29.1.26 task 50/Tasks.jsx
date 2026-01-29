import { useState, useEffect } from "react";

//1
export const Task1 = () => {
    const [count, setCount] = useState(0);
    return (
        <div>
            <h1>1.Create a counter with + and – buttons.</h1>
            <p>Count : {count}</p>
            <button onClick={() => setCount(count + 1)}>+</button>
            <button onClick={() => setCount(count - 1)}>-</button>

        </div>
    )
}

//2
export const Task2 = () => {
    const [count, setCount] = useState(0);
    const decrease = () => {
        if (count > 0)
            setCount(count - 1)

    }
    return (
        <div>
            <h1>2.Disable decrement button when count is zero.</h1>
            <p>{count}</p>
            <button onClick={() => setCount(count + 1)}>Increase</button>
            <button onClick={decrease} disabled={count === 0}>Decrease</button>
        </div>
    )
}

export const Task3 = () => {
    const [count, setCount] = useState(0);
    return (
        <div>
            <h1>3.Show "Count reached limit" when count greater than 10.</h1>
            <p>{count}</p>
            <button onClick={() => setCount(count + 1)}>Increase</button>
            {count > 10 && <p>Count reached limit</p>}

        </div>

    )
}

export const Task4 = () => {
    const [dark, setDark] = useState(false);
    return (
        <div style={{ color: dark ? "red" : "black", backgroundColor: dark ? "black" : "bisque" }}>
            <h1>4.Toggle between Light and Dark text color.</h1>
            <p>Toggle Text Color</p>
            <button onClick={() => setDark(!dark)}>Toggle</button>
        </div>
    )
}


export const Task5 = () => {
    const time = new Date().getHours();
    return (
        <div>
            <h1>5.Display a greeting message based on time (Morning/Evening).</h1>
            <h3>{time < 12 ? "Good Morning" : "Good Evening"}</h3>
        </div>
    )
}


export const Task6 = () => {
    const [name, setname] = useState("");
    return (
        <div>
            <h1>6.Show input length while typing.</h1>
            <input type="text" value={name}
                onChange={(e) => setname(e.target.value)}
                placeholder="Type something..." />

            <p>Length: {name.length}</p>
        </div>
    )
}



export const Task7 = () => {
    const [input, setInput] = useState("");

    return (
        <div>
            <h1>7. Limit input characters 1 to 20.</h1>

            <input
                type="text"
                maxLength={20}
                placeholder="Max 20 chars"
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />

            {input.length === 20 && (
                <p style={{ color: "red" }}>Max Limit 20 Chars</p>
            )}
        </div>
    );
};



export const Task8 = () => {
    const [text, setText] = useState("");
    return (
        <div>
            <h1>8.Show remaining characters count.</h1>
            <input maxLength={20} onChange={e => setText(e.target.value)} />
            <p>Remaining: {20 - text.length}</p>
        </div>
    );
};


export const Task9 = () => {
    const items = [{ name: "Apple" }, { name: "Banana" }, { name: "Cherry" }];

    return (
        <div>
            <h1>9.Display list items from an array of objects.</h1>
            <ul>
                {items.map((item, index) => (
                    <li key={index}>{item.name}</li>
                ))}
            </ul>
        </div>
    )
}

export const Task10 = () => {
    const list = [];
    return (
        <div>
            <h1>10.Show "No items available" if list is empty.</h1>
            {list.length === 0 ? "No items available" : "Item exist"}
        </div>
    )
}


export const Task11 = () => {
    const [name, setName] = useState("");
    const [items, setItems] = useState([]);

    const add = () => {
        if (name.trim() === "")
            return;

        setItems([...items, name]);
        setName("");
    }

    return (
        <div>
            <h1>11.Add new item to list using input and button.</h1>
            <input type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Enter item to add" />
            <button onClick={add}>Add</button>

            <ul>
                {items.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>

        </div>
    )
}




export const Task12 = () => {
    const [name, setName] = useState("");
    const [items, setItems] = useState([]);

    const add = () => {
        if (name.trim() === "")
            return;

        setItems([...items, name]);
        setName("");
    }

    return (
        <div>
            <h1>12.Clear input after adding item.</h1>
            <input type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Enter item to add" />
            <button onClick={add}>Add</button>

            <ul>
                {items.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>

        </div>
    )
}



export const Task13 = () => {
    const [name, setName] = useState("");
    const [items, setItems] = useState([]);

    const add = () => {
        if (name.trim() === "")
            return;

        setItems([...items, name]);
        setName("");
    }


    const removeLastItem = () => {
        setItems(items.slice(0, -1));
    }
    return (
        <div>
            <h1>13.Remove last item from the list.</h1>
            <input type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Enter item to add" />
            <button onClick={add}>Add</button>
            <button onClick={removeLastItem} disabled={items.length === 0}>Remove Last Item</button>

            <ul>
                {items.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>

        </div>
    )
}


export const Task14 = () => {
    const [name, setName] = useState("");
    const [items, setItems] = useState([]);
    const add = () => {
        if (name.trim() === "")
            return;

        setItems([...items, name]);
        setName("");
    }

    const removeitem = (removeindex) => {
        setItems(items.filter((_, index) => index !== removeindex))
    }

    return (
        <div>
            <h1>14.Remove a specific item using button.</h1>
            <input type="text" value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Enter item" />

            <button onClick={add}>Add Item</button>

            <ul>
                {items.map((item, index) => (
                    <li key={(index)}>{item}{" "}
                        <button onClick={() => removeitem(index)}>Remove</button></li>
                ))}
            </ul>
        </div>
    )
}



export const Task15 = () => {
    const [items, setItems] = useState(["Apple", "Banana", "Cherry"]);
    const [selectedIndex, setSelectedIndex] = useState(null);

    return (
        <div>
            <h1>15. Highlight selected list item</h1>

            <ul>
                {items.map((item, index) => (
                    <li
                        key={index}
                        onClick={() => setSelectedIndex(index)}
                        style={{
                            cursor: "pointer",
                            backgroundColor: selectedIndex === index ? "yellow" : "white",
                            padding: "5px",
                            margin: "2px 0",
                            border: "1px solid #ccc",
                        }}
                    >
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
};




export const Task16 = () => {
    const [items, setItems] = useState(["Apple", "Banana", "Cherry"]);
    const [selectedIndexes, setSelectedIndexes] = useState([]);

    const toggleSelect = (index) => {
        if (selectedIndexes.includes(index)) {
            // If already selected, remove it
            setSelectedIndexes(selectedIndexes.filter((i) => i !== index));
        } else {
            // If not selected, add it
            setSelectedIndexes([...selectedIndexes, index]);
        }
    };

    return (
        <div>
            <h1>16. Toggle item selection on click</h1>

            <ul>
                {items.map((item, index) => (
                    <li
                        key={index}
                        onClick={() => toggleSelect(index)}
                        style={{
                            cursor: "pointer",
                            backgroundColor: selectedIndexes.includes(index)
                                ? "lightgreen"
                                : "white",
                            padding: "5px",
                            margin: "2px 0",
                            border: "1px solid #ccc",
                        }}
                    >
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
};






export const Task17 = () => {
    const items = ["Apple", "orange", "banana"];

    return (
        <div>

            <h1>17.Show total number of list items.</h1>
            <ul>
                {items.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
            <h2>Total number of list items : {items.length}</h2>
        </div>
    )
}




export const Task18 = () => {
    const [items, setItems] = useState(["Apple", "Orange", "Banana"]);
    const [name, setName] = useState("");

    const addItem = () => {
        if (name.trim() === "") return;
        setItems([...items, name]);
        setName("");
    };

    return (
        <div>
            <h1>18. Display message when list count exceeds 5</h1>

            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter item"
            />
            <button onClick={addItem}>Add Item</button>

            <ul>
                {items.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>

            <h2>Total items: {items.length}</h2>

            {items.length > 5 && (
                <p style={{ color: "red", fontWeight: "bold" }}>
                    List has more than 5 items!
                </p>
            )}
        </div>
    );
};



export const Task19 = () => {
    const [name, setName] = useState("");
    const [items, setItems] = useState([]);

    const add = () => {
        if (name.trim() === "")
            return;

        setItems([...items, name]);
        setName("");
    }
    return (
        <div>
            <h1>19.Disable add button when input is empty.</h1>
            <input type="text" value={name}
                onChange={(e) => setName(e.target.value)} />
            <button onClick={add} disabled={name.length === 0}>Add</button>

            <ul>
                {items.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    )
}



export const Task20 = () => {
    const [number, setNumber] = useState("");
    const [square, setSquare] = useState(null);

    const calculateSquare = () => {
        const num = parseFloat(number);
        if (isNaN(num)) {
            setSquare(null);
        }
        else {
            setSquare(num * num);
        }

    }
    return (
        <div><h1>20.Convert number input into square value display.</h1>

            <input type="number" value={number}
                onChange={(e) => setNumber(e.target.value)}
                placeholder="Enter Number" />

            <button onClick={calculateSquare}> Calculate Square</button>

            {square !== null && (<h2>Square of the given number is: {square}</h2>)}

        </div>
    )
}


export const Task21 = () => {
    const [todo, setToto] = useState("");
    const [todolist, setTodoList] = useState([]);

    const add = () => {
        if (todo.trim() === "")
            return;

        setTodoList([...todolist, todo]);
        setToto("");

    }

    const remove = (removedindex) => {
        setTodoList(todolist.filter((_, index) => index !== removedindex))
    }

    return (
        <div>
            <h1>21.Create a basic todo list (add + delete).</h1>
            <input type="text" value={todo}
                onChange={e => setToto(e.target.value)}
                placeholder="Enter task to add" />
            <button onClick={add}>ADD</button>

            <ul>
                {
                    todolist.map((item, index) => (
                        <li key={index}>{item} {" "}
                            <button onClick={() => remove(index)}>Delete</button></li>
                    ))
                }
            </ul>
        </div>
    )
}



export const Task22 = () => {
    const [todo, setToto] = useState("");
    const [todolist, setTodoList] = useState([]);

    const add = () => {
        if (todo.trim() === "") return;

        setTodoList([...todolist, { text: todo, completed: false }]);
        setToto("");
    };

    const toggle = (i) => {
        setTodoList(
            todolist.map((item, index) =>
                index === i ? { ...item, completed: !item.completed } : item
            )
        );
    };

    const remove = (i) => {
        setTodoList(todolist.filter((_, index) => index !== i));
    };

    return (
        <div>
            <h1>22.Mark todo as completed.</h1>

            <input
                value={todo}
                onChange={(e) => setToto(e.target.value)}
            />
            <button onClick={add}>ADD</button>

            <ul>
                {todolist.map((item, index) => (
                    <li
                        key={index}
                        onClick={() => toggle(index)}
                        style={{
                            textDecoration: item.completed ? "line-through" : "none"
                        }}
                    >
                        {item.text}
                        <button onClick={() => remove(index)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};


export const Task23 = () => {
    const [todo, setTodo] = useState("");
    const [todolist, setTodoList] = useState([]);

    const add = () => {
        if (todo.trim() === "") return;

        setTodoList([...todolist, { text: todo, completed: false }]);
        setTodo("");
    };

    const toggle = (i) => {
        setTodoList(
            todolist.map((item, index) =>
                index === i ? { ...item, completed: !item.completed } : item
            )
        );
    };

    const remove = (i) => {
        setTodoList(todolist.filter((_, index) => index !== i));
    };

    // ⭐ IMPORTANT LINE (Task 23)
    const completedCount = todolist.filter(item => item.completed).length;

    return (
        <div>
            <h1>23. Show completed todos count</h1>

            <input
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
                placeholder="Enter task"
            />
            <button onClick={add}>ADD</button>

            <p>✅ Completed Todos: {completedCount}</p>

            <ul>
                {todolist.map((item, index) => (
                    <li
                        key={index}
                        onClick={() => toggle(index)}
                        style={{
                            cursor: "pointer",
                            textDecoration: item.completed ? "line-through" : "none"
                        }}
                    >
                        {item.text}
                        <button onClick={() => remove(index)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};



export const Task24 = () => {
    const [todos, setTodos] = useState([]);
    const [text, setText] = useState("");
    const [filter, setFilter] = useState("all"); // all | completed

    const addTodo = () => {
        if (text.trim() === "") return;
        setTodos([...todos, { text, completed: false }]);
        setText("");
    };

    const toggle = (i) => {
        setTodos(
            todos.map((t, index) =>
                index === i ? { ...t, completed: !t.completed } : t
            )
        );
    };

    // ⭐ filter logic
    const filteredTodos =
        filter === "all"
            ? todos
            : todos.filter(t => t.completed);

    return (
        <div>
            <h1>24. Filter todos</h1>

            <input
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Enter todo"
            />
            <button onClick={addTodo}>Add</button>

            <br /><br />

            <button onClick={() => setFilter("all")}>All</button>
            <button onClick={() => setFilter("completed")}>Completed</button>

            <ul>
                {filteredTodos.map((t, i) => (
                    <li
                        key={i}
                        onClick={() => toggle(i)}
                        style={{
                            cursor: "pointer",
                            textDecoration: t.completed ? "line-through" : "none"
                        }}
                    >
                        {t.text}
                    </li>
                ))}
            </ul>
        </div>
    );
};




export const Task25 = () => {
    const Button = ({ text, onClick }) => {
        return <button onClick={onClick}>{text}</button>
    }

    return (
        <div>
            <h1>25.Create a reusable Button component.</h1>
            <Button text="Add" onClick={() => alert("Add button clicked")} />
            <Button text="Save" onClick={() => alert("Save button clicked")} />
            <Button text="Delete" onClick={() => alert("Delete button clicked")} />

        </div>
    )
}





export const Task26 = () => {
    const Button = ({ text }) => {
        return <button>{text}</button>
    }

    return (
        <div>
            <h1>26.Pass button text as props.</h1>
            <Button text="OK" />
            <Button text="CANCEL" />
        </div>
    )
}



export const Task27 = () => {

    const Button = ({ text, onClick }) => {
        return <button onClick={onClick}>{text}</button>;
    };

    return (
        <div>
            <h1>27.Pass click handler as props.</h1>

            <Button text="Add" onClick={() => alert("Add clicked")} />
            <Button text="Update" onClick={() => alert("Update clicked")} />
            <Button text="Delete" onClick={() => alert("Delete clicked")} />
        </div>
    );
};



export const Task28 = () => {
    const Card = ({ text, content }) => {
        return (
            <div style={{
                border: "1px solid #ccc",
                padding: "10px",
                margin: "10px 0",
                borderRadius: "5px",
                boxShadow: "2px 2px 5px #aaa"
            }}>
                <h2>{text}</h2>
                <p>{content}</p>
            </div>
        )
    }

    return (
        <div>
            <h1>28.Create a reusable Card component.</h1>
            <Card title="Card 1" content="This is the first card." />
            <Card title="Card 2" content="This is the second card." />
            <Card title="Card 3" content="This is the third card." />
        </div>
    )

}






export const Task29 = () => {

    // Reusable Card component
    const Card = ({ title, content }) => {
        return (
            <div style={{
                border: "1px solid #ccc",
                padding: "10px",
                margin: "10px 0",
                borderRadius: "5px",
                boxShadow: "2px 2px 5px #aaa"
            }}>
                <h3>{title}</h3>
                <p>{content}</p>
            </div>
        );
    };

    // Example dynamic data
    const data = [
        { title: "Card A", content: "This is content for Card A." },
        { title: "Card B", content: "This is content for Card B." },
        { title: "Card C", content: "This is content for Card C." },
    ];

    return (
        <div>
            <h1>29. Display data inside Card using props</h1>

            {data.map((item, index) => (
                <Card key={index} title={item.title} content={item.content} />
            ))}

        </div>
    );
};





export const Task30 = () => {

    // Reusable Card component
    const Card = ({ title, content }) => {
        return (
            <div style={{
                border: "1px solid #ccc",
                padding: "10px",
                margin: "10px 0",
                borderRadius: "5px",
                boxShadow: "2px 2px 5px #aaa"
            }}>
                <h3>{title}</h3>
                <p>{content}</p>
            </div>
        );
    };

    // Array of card data
    const cardData = [
        { title: "Card 1", content: "Content for card 1" },
        { title: "Card 2", content: "Content for card 2" },
        { title: "Card 3", content: "Content for card 3" },
        { title: "Card 4", content: "Content for card 4" }
    ];

    return (
        <div>
            <h1>30. Render multiple Cards using array data</h1>

            {cardData.map((item, index) => (
                <Card key={index} title={item.title} content={item.content} />
            ))}

        </div>
    );
};





export const Task31 = () => {
    const [show, setShow] = useState(false);

    return (
        <div>
            <h1>31. Show / Hide Modal</h1>

            <button onClick={() => setShow(true)}>Open Modal</button>

            {show && (
                <div style={overlayStyle}>
                    <div style={modalStyle}>
                        <h3>Modal Title</h3>
                        <p>This is a simple modal</p>
                        <button onClick={() => setShow(false)}>Close</button>
                    </div>
                </div>
            )}
        </div>
    );
};

const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
};

const modalStyle = {
    background: "#fff",
    padding: "20px",
    borderRadius: "8px",
    width: "300px",
    textAlign: "center",
};






export const Task32 = () => {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <h1>32. Close Modal on Button Click</h1>

            <button onClick={() => setOpen(true)}>Open Modal</button>

            {open && (
                <div style={overlayStyle1}>
                    <div style={modalStyle1}>
                        <h3>Modal</h3>
                        <p>Click the button to close this modal</p>

                        {/* Close button */}
                        <button onClick={() => setOpen(false)}>Close</button>
                    </div>
                </div>
            )}
        </div>
    );
};

const overlayStyle1 = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
};

const modalStyle1 = {
    background: "#fff",
    padding: "20px",
    borderRadius: "8px",
    width: "300px",
    textAlign: "center",
};






export const Task33 = () => {
    const items = [
        { name: "Apple", category: "Fruit" },
        { name: "Carrot", category: "Vegetable" },
        { name: "Banana", category: "Fruit" },
        { name: "Broccoli", category: "Vegetable" },
        { name: "Orange", category: "Fruit" },
    ];

    const [filter, setFilter] = useState("All");

    const filteredItems =
        filter === "All"
            ? items
            : items.filter((item) => item.category === filter);

    return (
        <div>
            <h1>33. Dropdown Filter</h1>

            <select onChange={(e) => setFilter(e.target.value)}>
                <option>All</option>
                <option>Fruit</option>
                <option>Vegetable</option>
            </select>

            <ul>
                {filteredItems.map((item, index) => (
                    <li key={index}>{item.name}</li>
                ))}
            </ul>
        </div>
    );
};




export const Task34 = () => {
    const [value, setValue] = useState("");

    return (
        <div>
            <h1>34. Show Selected Dropdown Value</h1>

            <select onChange={(e) => setValue(e.target.value)}>
                <option value="">Select</option>
                <option value="HTML">HTML</option>
                <option value="CSS">CSS</option>
                <option value="JavaScript">JavaScript</option>
                <option value="React">React</option>
            </select>

            {value && <p>Selected value: {value}</p>}
        </div>
    );
};





export const Task35 = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div>
            <h1>35. Loading Example</h1>

            {loading ? <p>Loading...</p> : <p>Content Loaded!</p>}
        </div>
    );
};





export const Task36 = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        document.title = `Count: ${count}`;
    }, [count]);

    return (
        <div>
            <h1>36.Change document title using useEffect.</h1>

            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increase</button>
        </div>
    );
};





export const Task37 = () => {

    useEffect(() => {
        console.log("Component loaded");
    }, []);

    return (
        <div>
            <h1>37. Console Log on Load</h1>
            <p>Check the console</p>
        </div>
    );
};






export const Task38 = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("Count changed:", count);
    }, [count]);

    return (
        <div>
            <h1>38. Console Log on State Change</h1>

            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increase</button>
        </div>
    );
};






const ComponentA = () => <h3>Component A</h3>;
const ComponentB = () => <h3>Component B</h3>;

export const Task39 = () => {
    const [showA, setShowA] = useState(true);

    return (
        <div>
            <h1>39. Toggle Between Two Components</h1>

            <button onClick={() => setShowA(!showA)}>
                Switch Component
            </button>

            {showA ? <ComponentA /> : <ComponentB />}
        </div>
    );
};





import img3 from "./img3.png";
import img2 from "./img2.png";
import img1 from "./img1.png";

export const Task40 = () => {
    const images = [img1, img2, img3];

    return (
        <div>
            <h1>40.Create a simple image gallery using array.</h1>
            {images.map((img, i) => (
                <img key={i} src={img} alt={`img-${i}`} width="150" />
            ))}
        </div>
    );
};



export const Task41 = () => {
    const [url, setUrl] = useState("");

    return (
        <div>
            <h1>41.Show image preview when URL is entered.</h1>
            <input
                type="text"
                placeholder="Enter image URL"
                onChange={(e) => setUrl(e.target.value)}
            />

            <br /><br />

            {url && (
                <img
                    src={img2}
                    alt="preview"
                    width="200"
                />
            )}
        </div>
    );
};








export const Task42 = () => {
  const [tab, setTab] = useState("home");

  return (
    <div>
<h1>42.Create a simple tab switcher.</h1>
      <button onClick={() => setTab("home")}>Home</button>
      <button onClick={() => setTab("about")}>About</button>
      <button onClick={() => setTab("contact")}>Contact</button>

      <div style={{ marginTop: "10px" }}>
        {tab === "home" && <p>Home Content</p>}
        {tab === "about" && <p>About Content</p>}
        {tab === "contact" && <p>Contact Content</p>}
      </div>
    </div>
  );
};




export const Task43 = () => {
  const [tab, setTab] = useState("home");

  const btnStyle = (name) => ({
    padding: "8px 12px",
    marginRight: "5px",
    border: "none",
    cursor: "pointer",
    background: tab === name ? "#007bff" : "#ddd",
    color: tab === name ? "#fff" : "#000",
  });

  return (
    <div>
      <h1>43. Highlight Active Tab</h1>

      <button style={btnStyle("home")} onClick={() => setTab("home")}>
        Home
      </button>
      <button style={btnStyle("about")} onClick={() => setTab("about")}>
        About
      </button>
      <button style={btnStyle("contact")} onClick={() => setTab("contact")}>
        Contact
      </button>

      <div style={{ marginTop: "10px" }}>
        {tab === "home" && <p>Home Content</p>}
        {tab === "about" && <p>About Content</p>}
        {tab === "contact" && <p>Contact Content</p>}
      </div>
    </div>
  );
};





export const Task44 = () => {
  const items = ["Apple", "Banana", "Carrot", "Orange"];
  const [checkedItems, setCheckedItems] = useState([]);

  const handleChange = (item) => {
    if (checkedItems.includes(item)) {
      setCheckedItems(checkedItems.filter((i) => i !== item));
    } else {
      setCheckedItems([...checkedItems, item]);
    }
  };

  return (
    <div>
<h1>44.Create a checkbox list from array.</h1>
      {items.map((item, index) => (
        <div key={index}>
          <input
            type="checkbox"
            checked={checkedItems.includes(item)}
            onChange={() => handleChange(item)}
          />
          <label>{item}</label>
        </div>
      ))}

      <p>Selected: {checkedItems.join(", ") || "None"}</p>
    </div>
  );
};





export const Task45 = () => {
  const items = ["Apple", "Banana", "Cherry", "Date"];
  const [checkedItems, setCheckedItems] = useState([]);

  const handleChange = (item) => {
    if (checkedItems.includes(item)) {
      // Remove if already checked
      setCheckedItems(checkedItems.filter((i) => i !== item));
    } else {
      // Add if not checked
      setCheckedItems([...checkedItems, item]);
    }
  };

  return (
    <div>
      <h1>45. Count selected checkboxes</h1>
      {items.map((item, index) => (
        <div key={index}>
          <input
            type="checkbox"
            checked={checkedItems.includes(item)}
            onChange={() => handleChange(item)}
          />
          <label>{item}</label>
        </div>
      ))}
      <p>Selected count: {checkedItems.length}</p>
    </div>
  );
};







export const Task46 = () => {
  const items = ["Apple", "Banana", "Cherry", "Date"];
  const [checkedItems, setCheckedItems] = useState([]);

  const handleChange = (item) => {
    if (checkedItems.includes(item)) {
      setCheckedItems(checkedItems.filter((i) => i !== item));
    } else {
      setCheckedItems([...checkedItems, item]);
    }
  };

  return (
    <div>
      <h1>46. Show submit button only if a checkbox is selected</h1>
      {items.map((item, index) => (
        <div key={index}>
          <input
            type="checkbox"
            checked={checkedItems.includes(item)}
            onChange={() => handleChange(item)}
          />
          <label>{item}</label>
        </div>
      ))}

      {/* Show Submit button only if at least one checkbox is selected */}
      {checkedItems.length > 0 && <button>Submit</button>}
    </div>
  );
};






export const Task47 = () => {
  const [name, setName] = useState("");

  // Load saved name from localStorage when component mounts
  useEffect(() => {
    const savedName = localStorage.getItem("name");
    if (savedName) {
      setName(savedName);
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem("name", name); // Save to localStorage
    alert("Saved to localStorage!");
  };

  return (
    <div>
      <h1>47. Store simple data in localStorage</h1>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <button onClick={handleSave}>Save</button>
      <p>Stored Name: {name}</p>
    </div>
  );
};




export const Task48 = () => {
  const [name, setName] = useState("");

  // Load data from localStorage when component mounts
  useEffect(() => {
    const savedName = localStorage.getItem("name");
    if (savedName) {
      setName(savedName);
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem("name", name);
    alert("Saved to localStorage!");
  };

  return (
    <div>
      <h1>48. Retrieve localStorage data on reload</h1>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <button onClick={handleSave}>Save</button>
      <p>Stored Name: {name}</p>
    </div>
  );
};





export const Task49 = () => {
  const [name, setName] = useState("");

  // Load stored data when component mounts
  useEffect(() => {
    const savedName = localStorage.getItem("name");
    if (savedName) {
      setName(savedName);
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem("name", name);
    alert("Saved to localStorage!");
  };

  const handleClear = () => {
    localStorage.removeItem("name"); // Clear the specific item
    setName(""); // Clear state
    alert("LocalStorage cleared!");
  };

  return (
    <div>
      <h1>49. Clear stored data using button</h1>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <button onClick={handleSave}>Save</button>
      <button onClick={handleClear} style={{ marginLeft: "10px" }}>
        Clear
      </button>
      <p>Stored Name: {name}</p>
    </div>
  );
};






export const Task50 = () => {
  const [items, setItems] = useState([]); // List of items
  const [inputValue, setInputValue] = useState(""); // New item input
  const [filterValue, setFilterValue] = useState(""); // Filter input

  // Add new item
  const handleAdd = () => {
    if (inputValue.trim() !== "") {
      setItems([...items, inputValue.trim()]);
      setInputValue("");
    }
  };

  // Filter items based on filterValue
  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(filterValue.toLowerCase())
  );

  return (
    <div>
      <h1>50. Input + List + Filter</h1>

      {/* Add Item */}
      <input
        type="text"
        placeholder="Add new item"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>

      {/* Filter Items */}
      <input
        type="text"
        placeholder="Search items"
        value={filterValue}
        onChange={(e) => setFilterValue(e.target.value)}
        style={{ marginLeft: "10px" }}
      />

      {/* Display List */}
      <ul>
        {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => <li key={index}>{item}</li>)
        ) : (
          <li>No items found</li>
        )}
      </ul>
    </div>
  );
};
