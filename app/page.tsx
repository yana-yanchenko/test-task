
"use client";
import { useState, useEffect } from "react";
import {Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {AlarmClockCheck, ChevronDown, ArrowDownWideNarrow, Star, ArrowDown01, ListFilter, SlidersHorizontal, X} from "lucide-react";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
import {Input} from "@/components/ui/input";
import {DropdownMenu, DropdownMenuContent, DropdownMenuTrigger} from "@/components/ui/dropdown-menu";
import {HoverCard, HoverCardContent, HoverCardTrigger} from "@/components/ui/hover-card";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";
import { accountsData } from "@/lib/data";
import { PokemonTcgCard, AccountWithOffer } from "@/app/type";

function AccountCard({ account }: { account: AccountWithOffer }) {
    const [cardData, setCardData] = useState<PokemonTcgCard[]>(account.cards || []);
    const [selectedCard, setSelectedCard] = useState<PokemonTcgCard | null>(null);

    const sortByRarity = () => {
        setCardData([...cardData].sort((a, b) => Number(b.rarity) - Number(a.rarity)));
    };

    useEffect(() => {
        if (selectedCard) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedCard]);

    return (
        <Card className=" min-w-[380px] rounded-2xl overflow-hidden border border-amber-300/50 bg-gradient-to-b from-[#F8FCFD] via-[#F0F8FB] to-[#E8F4F8] [box-shadow:0_1px_0_rgba(255,255,255,0.5)_inset,0_8px_20px_rgba(212,175,55,0.12)] bg-[#4EC5F11A]">
            <CardHeader className="space-y-2 text-sm font-medium border-b border-amber-300/30  ">
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="font-bold tracking-wide text-[#2D3748] text-lg">ID: {account.id}</h2>
                        <p className="text-xs text-slate-500">Status: <span className="text-emerald-600 font-bold uppercase">{account.status}</span></p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-slate-500">Game: {account.gameType}</p>
                        <p className="text-xs text-slate-500">Level: {account.level}</p>
                    </div>
                </div>
                
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2">
                    <div className="flex justify-between border-b border-amber-100 pb-0.5">
                        <span className="text-slate-500">Gold:</span>
                        <span className="font-semibold text-[#2D3748]">{account.pokemonGold}</span>
                    </div>
                    <div className="flex justify-between border-b border-amber-100 pb-0.5">
                        <span className="text-slate-500">Shinedust:</span>
                        <span className="font-semibold text-[#2D3748]">{account.shinedust}</span>
                    </div>
                    <div className="flex justify-between border-b border-amber-100 pb-0.5">
                        <span className="text-slate-500">Tickets:</span>
                        <span className="font-semibold text-[#2D3748]">{account.shopTickets}</span>
                    </div>
                    <div className="flex justify-between border-b border-amber-100 pb-0.5">
                        <span className="text-slate-500">Tokens:</span>
                        <span className="font-semibold text-[#2D3748]">{account.tradeTokens}</span>
                    </div>
                </div>

                <HoverCard>
                    <HoverCardTrigger className="block w-full rounded-md border border-amber-300/30  from-[#E8D88E]/12 to-transparent py-4 text-sm
shadow-sm transition-colors] text-[#2D3748] bg-[#FFD23099]/70 px-6 font-semibold transition-all duration-300 hover:ring-4 hover:ring-[#FFD230]/40 mt-2"  >
                        Full Account & Offer Info
                    </HoverCardTrigger>
                    <HoverCardContent side="right" align="start" sideOffset={-8} className="w-80 text-m p-4 bg-white text-[#2D3748] border border-amber-300 shadow-xl ring-1 ring-amber-200">
                        <div className="space-y-4">
                            <section>
                                <h4 className="font-bold text-sm border-b pb-1 mb-2 uppercase text-amber-700">Account Resources</h4>
                                <div className="grid grid-cols-2 gap-2 text-xs">
                                    <p>Pack Hourglasses: <b>{account.packHourglasses}</b></p>
                                    <p>Wonder Hourglasses: <b>{account.wonderHourglasses}</b></p>
                                    <p>Event Hourglasses: <b>{account.eventHourglasses}</b></p>
                                    <p>Trade Hourglasses: <b>{account.tradeHourglasses}</b></p>
                                </div>
                            </section>
                            <section>
                                <h4 className="font-bold text-sm border-b pb-1 mb-2 uppercase text-amber-700">Offer Details</h4>
                                <div className="grid grid-cols-1 gap-1 text-xs">
                                    <p>Game Type ID: <b>{account.gameTypeId}</b></p>
                                    <p>Currency: <b>{String(account.currency)}</b></p>
                                    <p>Amount (Cents): <b>{account.amountCents}</b></p>
                                    <p>Account ID (Offer): <b>{account.accountId || account.id}</b></p>
                                </div>
                            </section>
                            <section>
                                <h4 className="font-bold text-sm border-b pb-1 mb-2 uppercase text-amber-700">System Info</h4>
                                <div className="grid grid-cols-1 gap-1 text-[10px] text-slate-500">
                                    <p>Created: {new Date(account.createdAt).toLocaleString()}</p>
                                    <p>Updated: {new Date(account.updatedAt).toLocaleString()}</p>
                                    <p>Deleted: {account.deleted ? "Yes" : "No"}</p>
                                </div>
                            </section>
                        </div>
                    </HoverCardContent>
                </HoverCard>
            </CardHeader>
            <CardContent className="-mb-5  ">
                <CardAction className="flex items-center gap-2 -mt-4.75">
                    <Input type="search" placeholder="Search cards" className="h-9 pl-9 flex bg-white/80 text-[#2D3748]"></Input>
                    <Button
                        onClick={sortByRarity}
                        variant="outline"
                        className="shrink-0 z-3  text-[#2D3748]   bg-[#FFD23099]/70 border-amber-300/40 flex items-center justify-center rounded-lg font-semibold transition-all duration-300 hover:scale-102 group backdrop-blur-md border  relative  group hover:bg-[#FFD23099]/70"
                    >
                        <SlidersHorizontal className="w-4 h-4 text-[#2D3748] " />
                    </Button>
                </CardAction>
                {/* Контейнер для списка с плавным переходом */}
                <div className="relative mt-4">
                    <ScrollArea className="h-105 w-87.5 rounded-lg border border-amber-300/50 ring-1 ring-[rgba(212,175,55,0.2)] bg-[#ECF0F1]/80 shadow-sm [box-shadow:0_1px_0_rgba(255,255,255,0.4)_inset,0_4px_16px_rgba(212,175,55,0.2)]">
                        <div className="p-1 grid grid-cols-3 gap-2 ">
                            {cardData.map((card, idx) => (
                                <Avatar 
                                    key={idx} 
                                    onClick={() => setSelectedCard(card)}
                                    className="w-full h-40 bg-white/90 transform-gpu transition-transform duration-200 ease-out hover:scale-[1.06] cursor-pointer"
                                >
                                    <AvatarImage className="object-cover w-full h-full rounded-xs" src={card.src} alt={`image-${idx + 1}`} />
                                    <AvatarFallback>IMG</AvatarFallback>
                                </Avatar>
                            ))}
                        </div>
                    </ScrollArea>
                    <div className="absolute bottom-0 left-0 right-0 h-20 bg-linear-to-t from-[#f8e08c]/30 via-[#E8F4F8]/40 to-transparent pointer-events-none rounded-b-lg" />
                </div>

                <div className="mt-3 flex items-center gap-2">
                    <Link href={`/cards?id=${account.id}`} className="flex-1">
                        <Button
                            variant="secondary"
                            className="w-full z-3 backdrop-blur-md border border-amber-300/40 bg-[#FFD23099]/70 text-[#2D3748] transition-all relative overflow-hidden py-2 rounded-lg font-semibold duration-300 hover:scale-102 group hover:bg-[#FFD23099]/70"
                        >
                            <span>Show all cards</span>
                        </Button>
                    </Link>
                </div>
            </CardContent>
            <CardFooter className="pt-7 border-t border-amber-300/50 dark:border-amber-300/20  from-amber-50/30 to-transparent dark:from-zinc-800/30 ">
                <div className="flex w-full items-center justify-center">
                    <span className="text-lg font-bold text-[#2d3748] ">{account.price}</span>
                </div>
            </CardFooter>

            {/* Modal */}
            {selectedCard && (
                <div 
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200"
                    onClick={() => setSelectedCard(null)}
                >
                    <div 
                        className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden animate-in zoom-in-95 duration-200"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button 
                            onClick={() => setSelectedCard(null)}
                            className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-md rounded-full text-slate-600 hover:bg-white hover:text-black transition-colors shadow-sm"
                        >
                            <X className="w-5 h-5" />
                        </button>
                        <div className="flex flex-col md:flex-row">
                            <div className="w-full md:w-1/2 p-6">
                                <div className="aspect-[3/4] relative rounded-xl overflow-hidden border border-amber-100 shadow-inner bg-slate-50">
                                    <img 
                                        src={selectedCard.src} 
                                        alt={selectedCard.name} 
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                            </div>
                            <div className="w-full md:w-1/2 p-6 flex flex-col justify-center">
                                <div className="space-y-6">
                                    <div className="space-y-4">
                                        <div className="flex flex-col gap-1">
                                            <h3 className="text-2xl font-black text-[#2D3748]">{selectedCard.name}</h3>
                                            <p className="text-xs text-slate-400 font-mono">ID: {selectedCard.id}</p>
                                            <div className="flex items-center gap-2 px-3 py-1 bg-amber-50 rounded-full border border-amber-200 w-fit mt-1">
                                                <span className="text-xs font-bold text-amber-700 uppercase">Rarity {selectedCard.rarity}</span>
                                                <div className="flex">
                                                    {[...Array(Number(selectedCard.rarity))].map((_, i) => (
                                                        <div key={i} className="w-2 h-2 rounded-full bg-amber-400 ml-0.5" />
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                                <span className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Set ID</span>
                                                <span className="text-sm font-bold text-slate-700 block">{selectedCard.setId}</span>
                                            </div>
                                            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                                <span className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Type</span>
                                                <span className="text-sm font-bold text-slate-700 block">{selectedCard.isTrainer ? "Trainer" : "Pokemon"}</span>
                                            </div>
                                            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                                <span className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Ability</span>
                                                <span className="text-sm font-bold text-slate-700 block">{selectedCard.hasAbility ? "Yes" : "No"}</span>
                                            </div>
                                            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                                <span className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Status</span>
                                                <span className="text-sm font-medium text-emerald-600 block">Collected</span>
                                            </div>
                                        </div>

                                        <div className="pt-4 border-t border-slate-100">
                                            <h4 className="text-[10px] font-bold text-slate-400 uppercase mb-2">System Information</h4>
                                            <div className="space-y-1 text-[10px] text-slate-500">
                                                <p>Created: {new Date(selectedCard.createdAt).toLocaleString()} {selectedCard.createdBy && `by ${selectedCard.createdBy}`}</p>
                                                <p>Updated: {new Date(selectedCard.updatedAt).toLocaleString()} {selectedCard.updatedBy && `by ${selectedCard.updatedBy}`}</p>
                                                <p>Deleted: {selectedCard.deleted ? "Yes" : "No"} {selectedCard.deletedAt && `at ${new Date(selectedCard.deletedAt).toLocaleString()}`}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </Card>
    );
}

export default function Home() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-white/90 to-[#ECF0F1]/70 font-sans p-10">
            <div className="flex flex-wrap justify-center gap-8 max-w-7xl">
                {accountsData.map((account) => (
                    <AccountCard key={account.id} account={account} />
                ))}
            </div>
        </div>
    );
}
