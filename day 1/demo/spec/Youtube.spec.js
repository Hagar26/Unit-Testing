const Channel = require("../src/Youtube");

//AAA : Arrange, Act , Assert
//teardown setup functions (4)
describe("Channel class:", () => {
    let channel
  beforeAll(() => {
    console.log("before all");
});
beforeEach(() => {
      channel = new Channel("ITI");
    // console.log("before each");
  });
  // afterAll(()=>{
  //     console.log("after all");

  // })

  describe("subscribe function:", () => {
    it("should add new user to subscribers", () => {
      //arrange
      let user = {
        //fake (dummy)
        email: "ali@test.com",
      };
      //act
      channel.subscribe(user);
      //assert
      // expect(channel.subscribers).toEqual([user])
      expect(channel.subscribers).toHaveSize(1);
      expect(channel.subscribers[0].email).toBe(user.email);
    });
    it("should add 2 users", () => {
      let user1 = {
        //fake (dummy)
        email: "ali@test.com",
      };
      let user2 = {
        //fake (dummy)
        email: "mona@test.com",
      };
      channel.subscribe(user1);
      channel.subscribe(user2);

      expect(channel.subscribers).toHaveSize(2);
    });
  });

  describe("unsubscribe function:", () => {
    it("should remove user form subscribers", () => {
      //arrange
      let user = {
        //fake (dummy)
        email: "soha@test.com",
      };
      channel.subscribe(user);
      //act
      channel.unsubscribe(user);
      //assert
      expect(channel.subscribers).toHaveSize(0);
    });
  });
  describe('uploadNewVideo function:', () => {
    it("add new video and notify subscribers",()=>{
        // let user={
        //     email:"ahmed@test.com",
        //     notify:()=>{},
        //     test:()=>{
        //         return 4 //stub
        //     }
        // }
        // spyOn(user,"notify")
        // spyOn(user,"test")
        let user=jasmine.createSpyObj(["notify","test"],{email:"ahmed@test.com"})
        user.test.and.returnValue(5)
        
        channel.subscribe(user)

        channel.uploadNewVideo("unit testing day 1")

        expect(channel.videos).toHaveSize(1)
        expect(user.notify).toHaveBeenCalledOnceWith("unit testing day 1")//mock
        expect(user.test).toHaveBeenCalledWith()
    })
  });
});
