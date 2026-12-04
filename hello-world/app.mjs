export const lambdaHandler = async (event, context) => {
  try {
    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "hello my friend",
      }),
    }
  } catch (err) {
    console.log(err)
    return err
  }
}
//Kathryn Erickson