import Platform from "../models/Platform.js";

class PlatformController {
    async GetAll(req, res) {
        try {
            const platform = await Episode.find()
            res.status(200).json(platform)
        } catch (err) {
            res.status(404).json("Ошибка при получении платформы: " + err)
        }

    }

    async GetOne(req,res){
      try{
        const { id} = req.params;
        const platform = await Platform.findById(id);
        if (!platform){
          return res.status(404).json({message: "Такой платформы не существует"});
        }
        return res.status(200).json(platform);

      } catch(err){
        return res.status(500).json({message: "Ошибка при получения платформы"})
      }
    }

    async Create(req, res) {
        try {
            const { title,description,cover,audioUrl,duration,userId} = req.body;
            const platform = await Platform.create({

                title,
                description,
                cover,
                audioUrl,
                duration,
                userId,
            });
            res.status(200).json(platform)
        }catch (err) {
            res.status(400).json("Ошибка при создании платформы: ", + err)
        }
    }



    async DeletePlatform(req, res) {
        try {
          const { id } = req.params;
          const platform = await Platform.findByIdAndDelete(id);
          if (!platform) {
            res.status(404).json("Такой платформы не существует");
          }
          res.status(200).json("Платформа успешно удален")
        } catch (err) {
          res.status(500).json("Ошибка при выполнении запроса" + err)
        }
      }





      async Path(req, res) {
        try {
          const { id } = req.params;
          const {title,description,cover,audioUrl,duration,userId  } = req.body;
          const updatePlatform = await Platform.findByIdAndUpdate(
            id,
            {
                title,description,cover,audioUrl,duration,userId
            },
            { new: true },
    
          );
    
          if (!updatePlatform) {
            res.status(404).json("Такой платформы не существует")
          }
          res.status(200).json(updatePlatform);
    
        } catch (err) {
          res.status(500).json("Ошибка при обновлении платформы" + err)
        }
      }
    
}

export default new PlatformController