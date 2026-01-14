function unAIify() {
    const params = new URL(window.location).searchParams;
    const query = params.get("q")
    
    if (query.includes("-ai")) {
        console.log(query)
        return
    }
    
    const new_query = query + " -ai"
    const href = new URL(window.location)
    href.searchParams.set("q", new_query)
    window.location = href.toString()
}    

unAIify();