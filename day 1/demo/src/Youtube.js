/**
 * representing the Youtube channel
 */
class Channel {
  /**
   * setting up the channel name, subscribers=[] and videos=[]
   * @param {string} name of the channel.
   */
  constructor(name) {
    this.name = name;
    this.subscribers = [];
    this.videos = [];
  }
  /**
   * participate a new subscriber to the channel
   * @param {{email:string}} user The object representing subscriber.
   **/
  subscribe(user) {
    let newUser = Object.assign(user);
    this.subscribers.push(newUser);
  }
 
  /**
   * unparticipate the subscriber to the channel
   * @param {{email:string}} user The object representing subscriber.
   **/
  unsubscribe(user) {
    this.subscribers = this.subscribers.filter(
      (subscriber) => subscriber.email != user.email
    );
  }
  /**
   * 1-upload a new video to the channel as Object {title: String}  
   * 2-notify all subscribers by calling subscriber.notify(title) 
   * with parameter title of the new video
   * @param {title} string The title of the new video
   **/

  uploadNewVideo(title) {
    // upload a new video
    this.videos.push({ title });
    // users then should get notified
    for (let user of this.subscribers) {
     user.notify(title);
     let res=user.test()
     res
    } 

  }
 
}

module.exports= Channel