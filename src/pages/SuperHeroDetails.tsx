import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import type { ISuperhero } from "@/interfaces/ISuperHero";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Calendar1, Loader,  MapPin, User, Users } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import axios from "axios";
import { Button } from "@/components/ui/button";

const SuperHeroDetails = () => {
  const { id } = useParams();
  const [hero, setHero] = useState<ISuperhero | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate()

  useEffect(() => {
  const fetchSingleHero = async () => {
    try {
      const res = await axios.get(
        `https://superhero-api.innovixmatrixsystem.com/api/collections/superheros/records/${id}`
      );
      setHero(res.data);
    } catch (err) {
      console.error("Failed to fetch Single Super Hero:", err);
    } finally {
      setLoading(false);
    }
  };

  if (id) {
    fetchSingleHero();
  }
}, [id]);

  if (loading) return <div className="flex justify-center items-center h-screen">
    <Loader className="animate-spin w-10 h-10"></Loader>
  </div>;
  if (!hero) return <div className="p-6 text-center">Hero not found</div>;
    
  const backToHome = () =>{
    navigate(-1)
  }


  return (
    <div className="p-2 md:p-6 w-11/12  md:w-10/12 mx-auto space-y-6 ">
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            {/* image */}
            <div className="flex justify-center ">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#E62429] to-[#1e2029] rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-300"></div>
                <img
                  src={hero.image?.url || "/placeholder.svg?height=400&width=400&query=superhero"}
                  alt={hero.name}
                  className="relative w-80 h-80 lg:w-96 lg:h-96 object-cover rounded-2xl shadow-2xl border-4 border-white"
                />
              </div>
            </div>

            {/* name and full name */}
            <div className="space-y-6">
              <div>
                <h1 className="text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-[#1e2029] to-[#E62429] bg-clip-text text-transparent">
                  {hero.name}
                </h1>
                <p className="text-xl text-gray-600 mb-4 font-medium">{hero.biography?.["full-name"]}</p>
                <div className="flex flex-wrap gap-2">
                  <Badge className={`${hero.biography?.alignment ? 'bg-green-500' : 'bg-[#E62429]'} text-white border-none`}>
                    {hero.biography?.alignment}
                  </Badge>
                  <Badge variant="outline" className="border-[#1e2029] text-[#1e2029] bg-white">
                    {hero.biography?.publisher}
                  </Badge>
                </div>
              </div>

              {/* Gender and race */}
              <p className="flex items-center gap-2 mb-1">
  <span className="flex items-center gap-1 text-sm text-gray-500 font-medium">
    <User className="w-4 h-4 text-[#E62429]" />
    Gender:
  </span>
  <span className="font-semibold text-[#1e2029]">
    {hero.appearance?.gender || "Unknown"}
  </span>
</p>
<p className="flex items-center gap-2">
  <span className="flex items-center gap-1 text-sm text-gray-500 font-medium">
    <MapPin className="w-4 h-4 text-[#E62429]" />
    Race:
  </span>
  <span className="font-semibold text-[#1e2029]">
    {hero.appearance?.race || "Unknown"}
  </span>
</p>
<Button onClick={backToHome} className="bg-[#1e2029]">Back To Home</Button>

            </div>
          </div>
        </div>
      </div>

    

    {/* Power stats */}
<Card className="bg-[#E62429] py-10 my-10">
  <CardHeader>
    <CardTitle className="text-white font-bold text-3xl">Power Stats</CardTitle>
  </CardHeader>
  <CardContent>
    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
      {hero.powerstats &&
        Object.entries(hero.powerstats).map(([key, value]) => (
          <li key={key} className="capitalize flex items-center gap-2">
            <span className="w-20 font-semibold text-white">{key}:</span>
            <Progress value={Number(value)} className="w-[60%]" />
          </li>
        ))}
    </ul>
  </CardContent>
</Card>


      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Biography */}
          <Card className="bg-white pt-0 border-2 border-gray-200 shadow-xl hover:shadow-2xl transition-shadow">
            <CardHeader className="bg-[#1e2029] text-white pt-4 pb-2 rounded-t-xl">
              <CardTitle className="flex items-center gap-3">
                <Calendar1 className="w-5 h-5 text-[#E62429]" />
                Biography
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 text-[#1e2029]">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-[#E62429] mb-1">Alter Egos</h4>
                  <p className="text-sm text-gray-700">{hero.biography?.["alter-egos"] || "No alter egos"}</p>
                </div>
                <Separator className="bg-gray-200" />
                <div>
                  <h4 className="font-semibold text-[#E62429] mb-1">Aliases</h4>
                  <p className="text-sm text-gray-700">{hero.biography?.aliases?.join(", ") || "None"}</p>
                </div>
                <Separator className="bg-gray-200" />
                <div>
                  <h4 className="font-semibold text-[#E62429] mb-1">Place of Birth</h4>
                  <p className="text-sm text-gray-700">{hero.biography?.["place-of-birth"] || "Unknown"}</p>
                </div>
                <Separator className="bg-gray-200" />
                <div>
                  <h4 className="font-semibold text-[#E62429] mb-1">First Appearance</h4>
                  <p className="text-sm text-gray-700">{hero.biography?.["first-appearance"] || "Unknown"}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Appearance */}
          <Card className="bg-white border-2 border-gray-200 pt-0 shadow-xl hover:shadow-2xl transition-shadow">
            <CardHeader className="bg-[#1e2029] text-white pt-4 pb-2 rounded-t-xl">
              <CardTitle className="flex items-center gap-3">
                <User className="w-5 h-5 text-[#E62429]" />
                Physical Appearance
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 text-[#1e2029]">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-[#E62429] mb-1">Height</h4>
                    <p className="text-sm text-gray-700">{hero.appearance?.height?.join(" / ") || "Unknown"}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#E62429] mb-1">Weight</h4>
                    <p className="text-sm text-gray-700">{hero.appearance?.weight?.join(" / ") || "Unknown"}</p>
                  </div>
                </div>
                <Separator className="bg-gray-200" />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-[#E62429] mb-1">Eye Color</h4>
                    <p className="text-sm text-gray-700">{hero.appearance?.["eye-color"] || "Unknown"}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#E62429] mb-1">Hair Color</h4>
                    <p className="text-sm text-gray-700">{hero.appearance?.["hair-color"] || "Unknown"}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Work & Connections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-white border-2 pt-0 border-gray-200 shadow-xl hover:shadow-2xl transition-shadow">
            <CardHeader className="bg-[#1e2029]  text-white pt-4 pb-2 rounded-t-xl">
              <CardTitle className="flex items-center gap-3">
                <Briefcase className="w-5 h-5 text-[#E62429]" />
                Work
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 text-[#1e2029]">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-[#E62429] mb-1">Occupation</h4>
                  <p className="text-sm text-gray-700">{hero.work?.occupation || "Unknown"}</p>
                </div>
                <Separator className="bg-gray-200" />
                <div>
                  <h4 className="font-semibold text-[#E62429] mb-1">Base of Operations</h4>
                  <p className="text-sm text-gray-700">{hero.work?.base || "Unknown"}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-2 pt-0 border-gray-200 shadow-xl hover:shadow-2xl transition-shadow">
            <CardHeader className="bg-[#1e2029] text-white pt-4 pb-2 rounded-t-xl">
              <CardTitle className="flex items-center gap-3">
                <Users className="w-5 h-5 text-[#E62429]" />
                Connections
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 text-[#1e2029]">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-[#E62429] mb-1">Group Affiliation</h4>
                  <p className="text-sm text-gray-700">{hero.connections?.["group-affiliation"] || "None"}</p>
                </div>
                <Separator className="bg-gray-200" />
                <div>
                  <h4 className="font-semibold text-[#E62429] mb-1">Relatives</h4>
                  <p className="text-sm text-gray-700">{hero.connections?.relatives || "Unknown"}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
    </div>
  );
};

export default SuperHeroDetails;
