const Home = () => {
    return (
        <main>
            <form>
                <div>
                    <label htmlFor="jobDescription">Job Description</label>
                    <textarea id="jobDescription" name="jobDescription" placeholder="Enter job description"></textarea>
                </div>

                <div>
                    <label htmlFor="resume">Resume</label>
                    <input type="file" id="resume" name="resume" accept=".pdf" />
                </div>

                <div>
                    <label htmlFor="selfDescription">Self Description</label>
                    <textarea id="selfDescription" name="selfDescription" placeholder="Enter self description"></textarea>
                </div>
            </form>
        </main>
    )
}

export default Home;